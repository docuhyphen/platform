package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.audit.AuditEventDraft
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.repository.exchange.ShareRepository
import com.docuhyphen.app.api.service.audit.AuditCaptureFailedException
import com.docuhyphen.app.api.service.audit.AuditDraftInvalidException
import com.docuhyphen.app.api.service.audit.AuditOwnerScopeResolver
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.audit.catalog.AuditActorKind
import com.docuhyphen.app.api.service.audit.catalog.AuditEventType
import com.docuhyphen.app.api.service.audit.catalog.AuditOutcome
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class ExchangeAccessManagementGuard @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val shareRepository: ShareRepository,
    private val authTokenContext: AuthTokenContext,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val auditRecorder: AuditRecorder,
    private val auditOwnerScopeResolver: AuditOwnerScopeResolver,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeAccessManagementGuard::class.java)
    }

    fun requireAccessViewAllowed(exchangeId: UUID)
    {
        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw ExchangeNotFoundException("Exchange not found")
        val session = loadSessionOrThrow(exchangeId)
        val decision = authorizationService.authorize(
            principal = principal,
            action = Action.EXCHANGE_MANAGE_ACCESS,
            resource = ResourceRef.exchange(exchangeId),
            context = authorizationContextFactory.currentContext(),
        )
        if (decision is Decision.Deny)
        {
            recordAuthorizationDenied(exchangeId, principal.id, Action.EXCHANGE_MANAGE_ACCESS.name, session.name)
            throw ExchangeNotFoundException("Exchange not found")
        }
    }

    fun requireSessionOwner(exchangeId: UUID)
    {
        val session = loadSessionOrThrow(exchangeId)

        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw ForbiddenException("Authentication required to manage access")
        val decision = authorizationService.authorize(
            principal = principal,
            action = Action.EXCHANGE_MANAGE_ACCESS,
            resource = ResourceRef.exchange(exchangeId),
            context = authorizationContextFactory.currentContext(),
        )
        if (decision is Decision.Deny)
        {
            recordAuthorizationDenied(exchangeId, principal.id, Action.EXCHANGE_MANAGE_ACCESS.name, session.name)
            throw ForbiddenException("Not authorized to manage access on this session")
        }
    }

    fun requireSessionOwnerAndReturn(exchangeId: UUID): Exchange
    {
        val session = loadSessionOrThrow(exchangeId)

        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw ForbiddenException("Authentication required to manage access")
        val decision = authorizationService.authorize(
            principal = principal,
            action = Action.EXCHANGE_MANAGE_ACCESS,
            resource = ResourceRef.exchange(exchangeId),
            context = authorizationContextFactory.currentContext(),
        )
        if (decision is Decision.Deny)
        {
            recordAuthorizationDenied(exchangeId, principal.id, Action.EXCHANGE_MANAGE_ACCESS.name, session.name)
            throw ForbiddenException("Not authorized to manage access on this session")
        }
        return session
    }

    fun manageAccessSenderOrganization(
        exchange: Exchange,
        requireOrganization: Boolean,
    ): UUID?
    {
        val ownerOrganizationId = exchange.ownerOrganizationId
        if (ownerOrganizationId == null)
        {
            if (requireOrganization)
            {
                throw IllegalArgumentException(
                    "A trusted recipient can be added only to an organization-owned Exchange",
                )
            }
            return null
        }

        if (authTokenContext.activeOrganizationId != ownerOrganizationId)
        {
            throw ForbiddenException("The active organization does not own this Exchange")
        }
        return ownerOrganizationId
    }

    private fun loadSessionOrThrow(exchangeId: UUID) =
        exchangeRepository.findById(exchangeId)
            ?: throw ExchangeNotFoundException("Exchange not found")

    fun requireMutableAccessShare(exchangeId: UUID, shareId: UUID): Share
    {
        val session = loadSessionOrThrow(exchangeId)
        val share = requireShareBelongsToSession(shareId, exchangeId)
        val callerAppUserId = authTokenContext.authToken.appUser?.id

        val initiatorId = session.initiator?.id
        if (
            initiatorId != null &&
            share.principalKind == PrincipalKind.USER &&
            share.principalId == initiatorId &&
            share.roleName == ExchangeShareRoleName.OWNER.name &&
            share.source == ShareSource.DIRECT
        )
        {
            throw ForbiddenException("Session owner access cannot be changed or revoked")
        }

        if (callerAppUserId != null && share.principalKind == PrincipalKind.USER && share.principalId == callerAppUserId)
        {
            throw ForbiddenException("You cannot modify or revoke your own access")
        }

        return share
    }

    private fun requireShareBelongsToSession(shareId: UUID, exchangeId: UUID): Share
    {
        val share = shareRepository.findById(shareId)
            ?: throw IllegalArgumentException("Share not found")
        if (share.resourceType != ResourceType.EXCHANGE || share.resourceId != exchangeId)
        {
            throw IllegalArgumentException("Share does not belong to this session")
        }
        return share
    }

    fun requireAssignableRole(roleName: ExchangeShareRoleName)
    {
        if (roleName == ExchangeShareRoleName.OWNER)
        {
            throw IllegalArgumentException("The owner role is reserved for the Exchange initiator")
        }
    }

    private fun recordAuthorizationDenied(
        exchangeId: UUID,
        actorId: UUID,
        action: String,
        exchangeName: String? = null,
    )
    {
        try
        {
            auditRecorder.record(
                AuditEventDraft(
                    owner = auditOwnerScopeResolver.resolve(ResourceType.EXCHANGE, exchangeId),
                    eventTypeKey = AuditEventType.AUTHORIZATION_DENIED.key,
                    outcome = AuditOutcome.DENIED,
                    actorId = actorId,
                    actorKind = AuditActorKind.HUMAN,
                    targetType = ResourceType.EXCHANGE.name,
                    targetId = exchangeId.toString(),
                    targetLabel = exchangeName,
                    payload = mapOf("action" to action),
                )
            )
        }
        catch (e: AuditDraftInvalidException)
        {
            logger.warn(
                "ExchangeAccessManagementService: AuditRecorder rejected AUTHORIZATION_DENIED draft: {}",
                e.message
            )
        }
        catch (e: AuditCaptureFailedException)
        {
            logger.error(
                "ExchangeAccessManagementService: AuditRecorder capture failed (fail-closed) for AUTHORIZATION_DENIED: {}",
                e.message,
                e
            )
        }
    }
}
