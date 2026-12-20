package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.extension.normalizeEmailOrNull
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.auth.authz.ShareConstraints
import com.docuhyphen.app.api.model.dto.SessionAccessEntryDto
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.resource.model.ExchangeRecipientSelectionRequest
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import java.sql.Timestamp
import java.util.*

@ApplicationScoped
class ExchangeAccessManagementService @Inject constructor(
    private val shareService: ShareService,
    private val shareQueryService: ShareQueryService,
    private val exchangeRecipientService: ExchangeRecipientService,
    private val authTokenContext: AuthTokenContext,
    private val exchangeFeatureSubscriptionGuard: ExchangeFeatureSubscriptionGuard,
    private val guard: ExchangeAccessManagementGuard,
    private val principalResolver: ExchangeAccessPrincipalResolver,
    private val sharingPolicy: ExchangeAccessSharingPolicy,
    private val accessGrantNotifier: ExchangeAccessGrantNotifier,
    private val trustedParticipantInvitations: ExchangeTrustedParticipantInvitationService,
    private val primaryRecipientReplacement: ExchangePrimaryRecipientReplacementService,
    private val noAuthInvitationResender: ExchangeNoAuthInvitationResender,
)
{
    @Transactional
    fun grantAccess(
        exchangeId: UUID,
        principalKind: String,
        principalId: String,
        roleName: ExchangeShareRoleName,
        constraintsJson: String? = null,
        expiresAtEpochMillis: Long? = null,
    )
    {
        val session = guard.requireSessionOwnerAndReturn(exchangeId)
        val senderOrganizationId = guard.manageAccessSenderOrganization(session, requireOrganization = false)
        exchangeFeatureSubscriptionGuard.requireAdvancedAccessControls(
            session,
            constraintsJson,
            expiresAtEpochMillis,
        )

        val requestedKind = principalResolver.parsePrincipalKind(principalKind)
        guard.requireAssignableRole(roleName)

        val callerAppUserId = authTokenContext.authToken.appUser?.id
        if (requestedKind == PrincipalKind.USER && principalId.trim() == callerAppUserId?.toString())
        {
            throw IllegalArgumentException("You cannot add yourself to a session you own")
        }
        val normalizedGrantEmail = principalId.trim().normalizeEmailOrNull()
        if (normalizedGrantEmail != null && callerAppUserId != null)
        {
            val callerEmail = authTokenContext.authToken.appUser?.email
            if (normalizedGrantEmail.equals(callerEmail, ignoreCase = true))
            {
                throw IllegalArgumentException("You cannot add yourself to a session you own")
            }
        }

        val (kind, principalUuid) = principalResolver.resolvePrincipal(session, requestedKind, principalId)
        val actorId = callerAppUserId
            ?: throw ForbiddenException("A user account is required to manage access")
        sharingPolicy.enforceSharingPolicy(senderOrganizationId, actorId, kind, principalUuid)
        val normalizedConstraints = ShareConstraints.normalizeForStorage(constraintsJson)

        val directShare = shareService.grant(
            resourceType = ResourceType.EXCHANGE,
            resourceId = exchangeId,
            principalKind = kind,
            principalId = principalUuid,
            roleName = roleName,
            grantedBy = callerAppUserId?.let(PrincipalRef::user),
            constraintsJson = normalizedConstraints,
            expiresAt = expiresAtEpochMillis?.let { Timestamp(it) },
            resourceLabel = session.name,
        )
        val binding = principalResolver.recipientBinding(session, kind, principalUuid)
        exchangeRecipientService.createBinding(
            exchangeId = exchangeId,
            directShare = directShare,
            purpose = ExchangeRecipientPurpose.PARTICIPANT,
            selectionType = binding.selectionType,
            targetOrganizationId = binding.targetOrganizationId,
            acceptanceStatus = ExchangeRecipientAcceptanceStatus.NOT_REQUIRED,
        )

        accessGrantNotifier.scheduleAccessGrantedNotification(
            session = session,
            kind = kind,
            principalUuid = principalUuid,
            rawPrincipalId = principalId.trim(),
            trustedInvitation = false,
        )
    }

    @Transactional
    fun inviteTrustedParticipant(
        exchangeId: UUID,
        selection: ExchangeRecipientSelectionRequest,
        roleName: ExchangeShareRoleName,
        constraintsJson: String? = null,
        expiresAtEpochMillis: Long? = null,
    ): List<SessionAccessEntryDto> = trustedParticipantInvitations.inviteTrustedParticipant(
        exchangeId,
        selection,
        roleName,
        constraintsJson,
        expiresAtEpochMillis,
    )

    @Transactional
    fun changeRole(exchangeId: UUID, shareId: UUID, roleName: ExchangeShareRoleName, constraintsJson: String? = null)
    {
        val session = guard.requireSessionOwnerAndReturn(exchangeId)
        exchangeFeatureSubscriptionGuard.requireAdvancedAccessControls(session, constraintsJson, null)
        guard.requireAssignableRole(roleName)
        guard.requireMutableAccessShare(exchangeId, shareId)
        val hasConstraintsPayload = constraintsJson != null
        val normalizedConstraints =
            if (hasConstraintsPayload) ShareConstraints.normalizeForStorage(constraintsJson) else null
        shareService.updateRoleAndConstraints(
            shareId = shareId,
            roleName = roleName,
            constraintsJson = normalizedConstraints,
            applyConstraints = hasConstraintsPayload,
            resourceLabel = session.name,
        )
    }

    @Transactional
    fun revokeAccess(exchangeId: UUID, shareId: UUID)
    {
        val session = guard.requireSessionOwnerAndReturn(exchangeId)
        guard.requireMutableAccessShare(exchangeId, shareId)
        shareService.revoke(
            shareId,
            authTokenContext.authToken.appUser?.id?.let(PrincipalRef::user),
            resourceLabel = session.name,
        )
    }

    @Transactional
    fun replacePrimaryRecipient(
        exchangeId: UUID,
        selection: ExchangeRecipientSelectionRequest,
    ): List<SessionAccessEntryDto> = primaryRecipientReplacement.replacePrimaryRecipient(exchangeId, selection)

    @Transactional
    fun resendNoAuthPrimaryRecipientInvitation(exchangeId: UUID) =
        noAuthInvitationResender.resendNoAuthPrimaryRecipientInvitation(exchangeId)

    fun getSessionAccessView(exchangeId: UUID): List<SessionAccessEntryDto>
    {
        guard.requireAccessViewAllowed(exchangeId)
        return shareQueryService.getSessionAccessView(exchangeId)
    }

    fun assertCanManageAccess(exchangeId: UUID)
    {
        guard.requireSessionOwner(exchangeId)
    }
}
