package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.entity.ExchangeRecipientType.GROUP
import com.docuhyphen.app.api.model.exchange.ExchangeResolvedParticipant
import com.docuhyphen.app.api.model.exchange.ResolvedExchangeRecipientSelection
import com.docuhyphen.app.api.model.identity.PreparedPersonResolution
import com.docuhyphen.app.api.resource.model.ExchangeInitiationDto
import com.docuhyphen.app.api.service.identity.ExternalIdentityResolutionService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeInitiationShareGranter @Inject constructor(
    private val shareService: ShareService,
    private val authTokenContext: AuthTokenContext,
    private val exchangeRecipientService: ExchangeRecipientService,
    private val exchangeRecipientAttestationService: ExchangeRecipientAttestationService,
    private val externalIdentityResolutionService: ExternalIdentityResolutionService,
)
{
    internal fun grantRecipientAccess(
        savedExchange: Exchange,
        sessionInitiationDto: ExchangeInitiationDto,
        resolvedPrimary: ResolvedExchangeRecipientSelection,
        resolvedParticipants: List<ExchangeResolvedParticipant>,
        appUserRecipient: AppUser?,
        recipientGroupId: UUID?,
        initiator: AppUser,
        activeOrganizationId: UUID?,
        requireAcceptance: Boolean,
        recipientNeedsApproval: Boolean,
    )
    {
        val primaryRecipientShare = grantRecipientShare(
            session = savedExchange,
            recipientType = resolvedPrimary.recipientType,
            recipientAppUser = appUserRecipient,
            recipientGroupId = recipientGroupId,
            initiator = initiator,
            dto = sessionInitiationDto,
            pendingApproval = recipientNeedsApproval,
        )
        grantParticipantShares(savedExchange, resolvedParticipants, initiator)
        val primaryRecipient = exchangeRecipientService.createBinding(
            exchangeId = savedExchange.id,
            directShare = primaryRecipientShare,
            purpose = ExchangeRecipientPurpose.PRIMARY,
            selectionType = resolvedPrimary.selectionType,
            targetOrganizationId = resolvedPrimary.targetOrganizationId,
            acceptanceStatus = if (requireAcceptance)
                ExchangeRecipientAcceptanceStatus.PENDING
            else
                ExchangeRecipientAcceptanceStatus.NOT_REQUIRED,
        )
        resolvedPrimary.trustedGroupValidation?.let { validation ->
            exchangeRecipientAttestationService.createGroupAttestation(primaryRecipient, validation)
        }
        resolvedPrimary.preparedPersonResolution?.let { prepared ->
            consumeTrustedPersonResolution(prepared, initiator.id, activeOrganizationId, savedExchange.id)
            exchangeRecipientAttestationService.createPersonAttestation(primaryRecipient, prepared)
        }
    }

    private fun grantRecipientShare(
        session: Exchange,
        recipientType: ExchangeRecipientType,
        recipientAppUser: AppUser?,
        recipientGroupId: UUID?,
        initiator: AppUser,
        dto: ExchangeInitiationDto,
        pendingApproval: Boolean = false,
    ): Share
    {
        val (principalKind, principalId) = when (recipientType)
        {
            GROUP -> recipientGroupId?.let { PrincipalKind.PRINCIPAL_GROUP to it }
                ?: throw IllegalArgumentException("Recipient group is required")

            else -> recipientAppUser?.let { PrincipalKind.USER to it.id }
                ?: throw IllegalArgumentException("Recipient user is required")
        }

        return shareService.grant(
            resourceType = ResourceType.EXCHANGE,
            resourceId = session.id,
            principalKind = principalKind,
            principalId = principalId,
            roleName = ExchangeInitiationShareTerms.recipientRoleFor(dto),
            grantedBy = PrincipalRef.user(initiator.id),
            source = ShareSource.DIRECT,
            constraintsJson = ExchangeInitiationShareTerms.sessionConstraintsJson(dto),
            status = if (pendingApproval) ShareStatus.PENDING_APPROVAL else ShareStatus.ACTIVE,
        )
    }

    fun grantInitiatorOwnerShare(session: Exchange, initiator: AppUser)
    {
        shareService.grant(
            resourceType = ResourceType.EXCHANGE,
            resourceId = session.id,
            principalKind = PrincipalKind.USER,
            principalId = initiator.id,
            roleName = ExchangeShareRoleName.OWNER,
            grantedBy = PrincipalRef.user(initiator.id),
            source = ShareSource.DIRECT,
        )
    }

    private fun grantParticipantShares(
        session: Exchange,
        participants: List<ExchangeResolvedParticipant>,
        initiator: AppUser,
    )
    {
        for (participant in participants)
        {
            val selection = participant.selection
            val trusted = selection.trustedGroupValidation != null || selection.preparedPersonResolution != null
            val participantShare = shareService.grant(
                resourceType = ResourceType.EXCHANGE,
                resourceId = session.id,
                principalKind = selection.principalKind,
                principalId = selection.principalId,
                roleName = participant.role,
                grantedBy = PrincipalRef.user(initiator.id),
                source = ShareSource.DIRECT,
                status = if (trusted) ShareStatus.PENDING_APPROVAL else ShareStatus.ACTIVE,
            )
            val recipient = exchangeRecipientService.createBinding(
                exchangeId = session.id,
                directShare = participantShare,
                purpose = ExchangeRecipientPurpose.PARTICIPANT,
                selectionType = selection.selectionType,
                targetOrganizationId = selection.targetOrganizationId,
                acceptanceStatus = if (trusted)
                    ExchangeRecipientAcceptanceStatus.PENDING
                else
                    ExchangeRecipientAcceptanceStatus.NOT_REQUIRED,
            )
            selection.trustedGroupValidation?.let { validation ->
                exchangeRecipientAttestationService.createGroupAttestation(recipient, validation)
            }
            selection.preparedPersonResolution?.let { prepared ->
                consumeTrustedPersonResolution(
                    prepared,
                    initiator.id,
                    authTokenContext.activeOrganizationId,
                    session.id
                )
                exchangeRecipientAttestationService.createPersonAttestation(recipient, prepared)
            }
        }
    }

    private fun consumeTrustedPersonResolution(
        prepared: PreparedPersonResolution,
        actorAppUserId: UUID,
        callerOrganizationId: UUID?,
        exchangeId: UUID,
    )
    {
        val organizationId = callerOrganizationId
            ?: throw IllegalArgumentException("An active organization is required for a trusted person")
        externalIdentityResolutionService.consumeForExchange(
            resolutionId = prepared.resolution.id,
            actorAppUserId = actorAppUserId,
            callerOrganizationId = organizationId,
            targetOrganizationId = prepared.resolution.targetOrganizationId,
            exchangeId = exchangeId,
        )
    }
}
