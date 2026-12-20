package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.audit.AuditEventDraft
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.informationrequest.InformationRequestAuditActor
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.audit.AuditOwnerScopeResolver
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.audit.catalog.AuditEventType
import com.docuhyphen.app.api.service.audit.catalog.AuditOutcome
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import com.docuhyphen.app.api.service.workflow.WorkflowEngineService
import com.docuhyphen.app.api.service.workflow.WorkflowInstanceLookupService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import com.docuhyphen.app.api.model.auth.authz.Decision as AuthDecision

@ApplicationScoped
class ExchangeRescindService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val authTokenContext: AuthTokenContext,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val requestParentLifecycle: InformationRequestParentLifecycleService,
    private val auditRecorder: AuditRecorder,
    private val auditOwnerScopeResolver: AuditOwnerScopeResolver,
    private val workflowInstanceLookupService: WorkflowInstanceLookupService,
    private val workflowEngineService: WorkflowEngineService,
    private val shareService: ShareService,
    private val statusChangeNotifier: ExchangeStatusChangeNotifier,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeRescindService::class.java)
    }

    fun rescindExchange(exchangeId: String): Exchange
    {
        val exchangeUuid = UUID.fromString(exchangeId)
        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw ForbiddenException("Authentication required to rescind this Exchange")
        val authorization = authorizationContextFactory.currentContext()
        if (authorizationService.authorize(
                principal, Action.EXCHANGE_RESCIND, ResourceRef.exchange(exchangeUuid), authorization,
            ) is AuthDecision.Deny
        )
        {
            if (authorizationService.authorize(
                    principal, Action.EXCHANGE_VIEW, ResourceRef.exchange(exchangeUuid), authorization,
                ) is AuthDecision.Allow
            ) {
                throw ForbiddenException("Only the initiator can rescind this Exchange")
            }
            throw ExchangeNotFoundException("Exchange not found")
        }

        val exchange = exchangeRepository.findByIdForUpdate(exchangeUuid)
            ?: throw ExchangeNotFoundException("Exchange not found")

        if (exchange.status == ExchangeStatus.RESCINDED)
        {
            return exchange
        }

        if (exchange.status != ExchangeStatus.INITIATED && exchange.status != ExchangeStatus.ACCEPTED_STARTED)
        {
            throw IllegalArgumentException("Only initiated or active Exchanges can be rescinded")
        }

        val rescindedAt = Timestamp.from(Instant.now())
        val previousStatus = exchange.status
        exchangeRepository.updateStatus(exchangeUuid, ExchangeStatus.RESCINDED)
        requestParentLifecycle.apply(
            exchangeUuid,
            ExchangeStatus.RESCINDED,
            false,
            InformationRequestAuditActor.of(
                RequestAccessContext(principal, authorizationContextFactory.currentContext()),
            ),
        )
        exchangeRepository.updateEndDate(exchangeUuid, rescindedAt)
        exchangeRepository.updateLastActivity(exchangeUuid, rescindedAt)

        auditRecorder.record(
            AuditEventDraft(
                eventTypeKey = AuditEventType.EXCHANGE_RESCINDED.key,
                outcome = AuditOutcome.SUCCESS,
                actorId = authTokenContext.authToken.appUser?.id,
                targetType = ResourceType.EXCHANGE.name,
                targetId = exchangeUuid.toString(),
                targetLabel = exchange.name,
                owner = auditOwnerScopeResolver.resolve(ResourceType.EXCHANGE, exchangeUuid),
                payload = mapOf(
                    "previousStatus" to previousStatus.name,
                    "newStatus" to ExchangeStatus.RESCINDED.name,
                ),
                idempotencyKey = "exchange.rescind:$exchangeUuid",
                businessTransactionId = exchangeUuid.toString(),
            )
        )

        workflowInstanceLookupService.findAllActiveForSubject(ResourceType.EXCHANGE.name, exchangeUuid)
            .forEach { instance ->
                workflowEngineService.cancel(instance.id, "Exchange rescinded")
            }

        shareService.revokeAllForResource(ResourceType.EXCHANGE, exchangeUuid, resourceLabel = exchange.name)

        val updatedExchange = exchangeRepository.findById(exchangeUuid)
            ?: throw ExchangeNotFoundException("Exchange not found")

        statusChangeNotifier.sendStatusChangeEmails(updatedExchange, ExchangeStatus.RESCINDED)
        statusChangeNotifier.broadcastStatusChange(updatedExchange, ExchangeStatus.RESCINDED)

        logger.info("Exchange {} rescinded by initiator {}", exchangeUuid, authTokenContext.authToken.appUser?.id)

        return updatedExchange
    }
}
