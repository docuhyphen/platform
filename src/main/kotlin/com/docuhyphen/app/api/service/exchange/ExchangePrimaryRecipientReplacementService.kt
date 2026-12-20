package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.SessionAccessEntryDto
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.informationrequest.InformationRequestAuditActor
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.resource.model.ExchangeRecipientSelectionRequest
import com.docuhyphen.app.api.resource.model.TrustedGroupRecipientSelectionRequest
import com.docuhyphen.app.api.resource.model.TrustedPersonRecipientSelectionRequest
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.identity.ExternalIdentityResolutionService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangePrimaryRecipientReplacementService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val shareService: ShareService,
    private val shareQueryService: ShareQueryService,
    private val exchangeRecipientService: ExchangeRecipientService,
    private val exchangeRecipientAttestationService: ExchangeRecipientAttestationService,
    private val externalIdentityResolutionService: ExternalIdentityResolutionService,
    private val authTokenContext: AuthTokenContext,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val requestParentLifecycle: InformationRequestParentLifecycleService,
    private val guard: ExchangeAccessManagementGuard,
    private val trustedSelectionResolver: ExchangeTrustedSelectionResolver,
    private val accessGrantNotifier: ExchangeAccessGrantNotifier,
)
{
    fun replacePrimaryRecipient(
        exchangeId: UUID,
        selection: ExchangeRecipientSelectionRequest,
    ): List<SessionAccessEntryDto>
    {
        guard.requireSessionOwnerAndReturn(exchangeId)
        val session = exchangeRepository.findByIdForUpdate(exchangeId)
            ?: throw ExchangeNotFoundException("Exchange not found")
        val senderOrganizationId = requireNotNull(
            guard.manageAccessSenderOrganization(session, requireOrganization = true),
        )

        if (session.status != ExchangeStatus.INITIATED)
        {
            throw IllegalArgumentException(
                "The primary recipient can be replaced only while the Exchange is a draft awaiting acceptance",
            )
        }
        if (selection !is TrustedPersonRecipientSelectionRequest &&
            selection !is TrustedGroupRecipientSelectionRequest
        )
        {
            throw IllegalArgumentException(
                "A primary recipient can be replaced only with a verified member or published group from a Trusted Organization",
            )
        }

        val currentPrimary = exchangeRecipientService.findPrimaryForUpdate(exchangeId)
            ?: throw IllegalArgumentException("The Exchange has no primary recipient to replace")
        require(currentPrimary.acceptanceStatus == ExchangeRecipientAcceptanceStatus.PENDING) {
            "Only a pending primary recipient can be replaced"
        }

        val caller = authTokenContext.authToken.appUser
            ?: throw ForbiddenException("A user account is required to manage access")

        val resolved = trustedSelectionResolver.resolveTrustedSelection(selection, caller, senderOrganizationId)

        val previousShare = shareService.getById(currentPrimary.directShareId)
            ?: throw IllegalArgumentException("The current primary recipient Share was not found")
        val preservedRole = previousShare.exchangeRoleName()
        val preservedConstraints = previousShare.constraintsJson

        exchangeRecipientService.releasePrimary(currentPrimary)
        shareService.revoke(previousShare.id, PrincipalRef.user(caller.id), resourceLabel = session.name)

        if (!session.requireRecipientSignIn)
        {
            session.requireRecipientSignIn = true
            exchangeRepository.update(session)
            requestParentLifecycle.enforceRecipientSignIn(
                exchangeId,
                InformationRequestAuditActor.of(
                    RequestAccessContext(PrincipalRef.user(caller.id), authorizationContextFactory.currentContext()),
                ),
            )
        }

        val newShare = shareService.grant(
            resourceType = ResourceType.EXCHANGE,
            resourceId = exchangeId,
            principalKind = resolved.principalKind,
            principalId = resolved.principalId,
            roleName = preservedRole,
            grantedBy = PrincipalRef.user(caller.id),
            source = ShareSource.DIRECT,
            constraintsJson = preservedConstraints,
            status = ShareStatus.PENDING_APPROVAL,
            resourceLabel = session.name,
        )

        exchangeRecipientService.findByDirectShareId(newShare.id)?.let { existingBinding ->
            require(
                existingBinding.exchangeId == exchangeId &&
                        existingBinding.purpose == ExchangeRecipientPurpose.PARTICIPANT,
            ) {
                "Replacement recipient has an incompatible Exchange binding"
            }
            exchangeRecipientService.reopenBinding(
                existingBinding,
                ExchangeRecipientPurpose.PRIMARY,
                resolved.selectionType,
                resolved.targetOrganizationId,
            )
        }

        val newPrimary = exchangeRecipientService.createBinding(
            exchangeId = exchangeId,
            directShare = newShare,
            purpose = ExchangeRecipientPurpose.PRIMARY,
            selectionType = resolved.selectionType,
            targetOrganizationId = resolved.targetOrganizationId,
            acceptanceStatus = ExchangeRecipientAcceptanceStatus.PENDING,
        )
        resolved.trustedGroupValidation?.let { validation ->
            exchangeRecipientAttestationService.createGroupAttestation(newPrimary, validation)
        }
        resolved.preparedPersonResolution?.let { prepared ->
            externalIdentityResolutionService.consumeForExchange(
                resolutionId = prepared.resolution.id,
                actorAppUserId = caller.id,
                callerOrganizationId = senderOrganizationId,
                targetOrganizationId = prepared.resolution.targetOrganizationId,
                exchangeId = exchangeId,
            )
            exchangeRecipientAttestationService.createPersonAttestation(newPrimary, prepared)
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
