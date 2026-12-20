package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.audit.AuditEventDraft
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.informationrequest.InformationRequestAuditActor
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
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
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import com.docuhyphen.app.api.service.workflow.WorkflowEngineService
import com.docuhyphen.app.api.service.workflow.WorkflowInstanceLookupService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import com.docuhyphen.app.api.model.auth.authz.Decision as AuthDecision

@ApplicationScoped
class ExchangeDeletionService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val authTokenContext: AuthTokenContext,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val requestParentLifecycle: InformationRequestParentLifecycleService,
    private val documentThumbnailService: DocumentThumbnailService,
    private val workflowInstanceLookupService: WorkflowInstanceLookupService,
    private val workflowEngineService: WorkflowEngineService,
    private val shareService: ShareService,
    private val auditRecorder: AuditRecorder,
    private val auditOwnerScopeResolver: AuditOwnerScopeResolver,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeDeletionService::class.java)
    }

    fun deleteExchange(exchangeId: String?)
    {
        if (exchangeId == null)
        {
            throw IllegalArgumentException("Session ID cannot be null")
        }

        val sessionUUID = UUID.fromString(exchangeId)

        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw ExchangeNotFoundException("Exchange not found")
        if (authorizationService.authorize(
                principal, Action.EXCHANGE_DELETE, ResourceRef.exchange(sessionUUID),
                authorizationContextFactory.currentContext()
            ) is AuthDecision.Deny
        )
        {
            throw ExchangeNotFoundException("Exchange not found")
        }

        var session = exchangeRepository.findByIdForUpdate(sessionUUID)?.apply {

            isDeleted = true
            dateDeleted = Timestamp.from(Instant.now())

        } ?: throw ExchangeNotFoundException("Exchange not found")

        exchangeRepository.update(session)
        requestParentLifecycle.apply(
            sessionUUID,
            session.status,
            true,
            InformationRequestAuditActor.of(
                RequestAccessContext(principal, authorizationContextFactory.currentContext()),
            ),
        )
        session.documents.forEach { document ->
            documentThumbnailService.scheduleDeletion(document.id.toString())
        }

        workflowInstanceLookupService.findAllActiveForSubject(ResourceType.EXCHANGE.name, sessionUUID)
            .forEach { instance ->
                workflowEngineService.cancel(instance.id, "Exchange deleted")
            }

        shareService.revokeAllForResource(ResourceType.EXCHANGE, sessionUUID, resourceLabel = session.name)

        recordExchangeDeleted(sessionUUID, session.name)

        logger.info("Exchange ${session.name} deleted")
    }

    private fun recordExchangeDeleted(exchangeId: UUID, exchangeName: String?)
    {
        try
        {
            auditRecorder.record(
                AuditEventDraft(
                    eventTypeKey = AuditEventType.EXCHANGE_DELETED.key,
                    outcome = AuditOutcome.SUCCESS,
                    actorId = authTokenContext.authToken.appUser?.id,
                    actorKind = AuditActorKind.HUMAN,
                    targetType = ResourceType.EXCHANGE.name,
                    targetId = exchangeId.toString(),
                    targetLabel = exchangeName,
                    owner = auditOwnerScopeResolver.resolve(ResourceType.EXCHANGE, exchangeId),
                )
            )
        }
        catch (e: AuditDraftInvalidException)
        {
            logger.warn("ExchangeUpdateService: AuditRecorder rejected EXCHANGE_DELETED draft: {}", e.message)
        }
        catch (e: AuditCaptureFailedException)
        {
            logger.error("ExchangeUpdateService: AuditRecorder capture failed for EXCHANGE_DELETED: {}", e.message, e)
        }
    }
}
