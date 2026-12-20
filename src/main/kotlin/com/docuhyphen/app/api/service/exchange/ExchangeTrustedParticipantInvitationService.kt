package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.auth.authz.ShareConstraints
import com.docuhyphen.app.api.model.dto.SessionAccessEntryDto
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.resource.model.ExchangeRecipientSelectionRequest
import com.docuhyphen.app.api.service.identity.ExternalIdentityResolutionService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.sql.Timestamp
import java.util.*

@ApplicationScoped
class ExchangeTrustedParticipantInvitationService @Inject constructor(
    private val shareService: ShareService,
    private val shareQueryService: ShareQueryService,
    private val exchangeRecipientService: ExchangeRecipientService,
    private val exchangeRecipientAttestationService: ExchangeRecipientAttestationService,
    private val externalIdentityResolutionService: ExternalIdentityResolutionService,
    private val authTokenContext: AuthTokenContext,
    private val exchangeFeatureSubscriptionGuard: ExchangeFeatureSubscriptionGuard,
    private val guard: ExchangeAccessManagementGuard,
    private val trustedSelectionResolver: ExchangeTrustedSelectionResolver,
    private val accessGrantNotifier: ExchangeAccessGrantNotifier,
)
{
    fun inviteTrustedParticipant(
        exchangeId: UUID,
        selection: ExchangeRecipientSelectionRequest,
        roleName: ExchangeShareRoleName,
        constraintsJson: String? = null,
        expiresAtEpochMillis: Long? = null,
    ): List<SessionAccessEntryDto>
    {
        val session = guard.requireSessionOwnerAndReturn(exchangeId)
        val senderOrganizationId = requireNotNull(
            guard.manageAccessSenderOrganization(session, requireOrganization = true),
        )
        exchangeFeatureSubscriptionGuard.requireAdvancedAccessControls(
            session,
            constraintsJson,
            expiresAtEpochMillis,
        )
        guard.requireAssignableRole(roleName)
        val caller = authTokenContext.authToken.appUser
            ?: throw ForbiddenException("A user account is required to manage access")
        val resolved = trustedSelectionResolver.resolveTrustedSelection(selection, caller, senderOrganizationId)
        require(!(resolved.principalKind == PrincipalKind.USER && resolved.principalId == caller.id)) {
            "You cannot add yourself to an Exchange you own"
        }
        val previousDirectShare = shareService.findDirectForPrincipalOnResource(
            resolved.principalKind,
            resolved.principalId,
            ResourceType.EXCHANGE,
            exchangeId,
        )
        if (previousDirectShare != null)
        {
            require(previousDirectShare.status == ShareStatus.REVOKED) {
                "This trusted recipient already has active or pending Exchange access"
            }
            exchangeRecipientService.findByDirectShareId(previousDirectShare.id)?.let { previousRecipient ->
                require(
                    previousRecipient.exchangeId == exchangeId &&
                            previousRecipient.purpose == ExchangeRecipientPurpose.PARTICIPANT,
                ) {
                    "This trusted recipient has an incompatible Exchange binding"
                }
                exchangeRecipientService.reopenBinding(
                    previousRecipient,
                    ExchangeRecipientPurpose.PARTICIPANT,
                    resolved.selectionType,
                    resolved.targetOrganizationId,
                )
            }
        }

        val normalizedConstraints = ShareConstraints.normalizeForStorage(constraintsJson)
        val participantShare = shareService.grant(
            resourceType = ResourceType.EXCHANGE,
            resourceId = exchangeId,
            principalKind = resolved.principalKind,
            principalId = resolved.principalId,
            roleName = roleName,
            grantedBy = PrincipalRef.user(caller.id),
            source = ShareSource.DIRECT,
            constraintsJson = normalizedConstraints,
            expiresAt = expiresAtEpochMillis?.let { Timestamp(it) },
            status = ShareStatus.PENDING_APPROVAL,
            resourceLabel = session.name,
        )
        val participant = exchangeRecipientService.createBinding(
            exchangeId = exchangeId,
            directShare = participantShare,
            purpose = ExchangeRecipientPurpose.PARTICIPANT,
            selectionType = resolved.selectionType,
            targetOrganizationId = resolved.targetOrganizationId,
            acceptanceStatus = ExchangeRecipientAcceptanceStatus.PENDING,
        )
        resolved.trustedGroupValidation?.let { validation ->
            exchangeRecipientAttestationService.createGroupAttestation(participant, validation)
        }
        resolved.preparedPersonResolution?.let { prepared ->
            externalIdentityResolutionService.consumeForExchange(
                resolutionId = prepared.resolution.id,
                actorAppUserId = caller.id,
                callerOrganizationId = senderOrganizationId,
                targetOrganizationId = prepared.resolution.targetOrganizationId,
                exchangeId = exchangeId,
            )
            exchangeRecipientAttestationService.createPersonAttestation(participant, prepared)
        }
        accessGrantNotifier.scheduleAccessGrantedNotification(
            session = session,
            kind = resolved.principalKind,
            principalUuid = resolved.principalId,
            rawPrincipalId = resolved.appUser?.email.orEmpty(),
            trustedInvitation = true,
        )
        return shareQueryService.getSessionAccessView(exchangeId)
    }
}
