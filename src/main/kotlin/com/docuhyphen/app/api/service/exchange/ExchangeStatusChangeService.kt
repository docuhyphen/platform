package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.exception.WorkflowConflictException
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.exchange.ExchangeLifecycleActor
import com.docuhyphen.app.api.model.informationrequest.InformationRequestAuditActor
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.model.workflow.TriggerRequest
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.resource.model.UpdateExchangeRequest
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestExchangeCompletionService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import com.docuhyphen.app.api.service.workflow.Decision
import com.docuhyphen.app.api.service.workflow.WorkflowEngineService
import com.docuhyphen.app.api.service.workflow.WorkflowInstanceLookupService
import com.docuhyphen.app.api.service.workflow.WorkflowStepInstanceLookupService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class ExchangeStatusChangeService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val authTokenContext: AuthTokenContext,
    private val exchangeRecipientService: ExchangeRecipientService,
    private val shareService: ShareService,
    private val workflowInstanceLookupService: WorkflowInstanceLookupService,
    private val workflowStepInstanceLookupService: WorkflowStepInstanceLookupService,
    private val workflowEngineService: WorkflowEngineService,
    private val requestParentLifecycle: InformationRequestParentLifecycleService,
    private val requestCompletion: InformationRequestExchangeCompletionService,
    private val endingIntents: ExchangeEndingIntentService,
    private val lifecycleAudit: ExchangeLifecycleAudit,
    private val statusChangeNotifier: ExchangeStatusChangeNotifier,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeStatusChangeService::class.java)
    }

    fun applyStatusChange(
        sessionUUID: UUID,
        request: UpdateExchangeRequest,
        recipientDecision: Boolean,
        principal: PrincipalRef,
        authCtx: AuthorizationContext,
        existingExchange: Exchange,
    ): Exchange?
    {
        val newStatus = request.status!!
        val previousStatus = existingExchange.status

        if (newStatus == ExchangeStatus.RESCINDED)
        {
            throw IllegalArgumentException("Use the rescind action to cancel an outgoing Exchange")
        }
        ExchangeStatusTransitions.requirePermitted(previousStatus, newStatus)

        if (newStatus == ExchangeStatus.ACCEPTED_STARTED || newStatus == ExchangeStatus.REJECTED)
        {
            val runningDraftApproval = workflowInstanceLookupService
                .findActiveForSubjectAndTrigger(sessionUUID, "exchange.draft_submitted")
            if (runningDraftApproval != null)
            {
                throw WorkflowConflictException(
                    "This Exchange is awaiting sender approval before the recipient may decide."
                )
            }
            val actorId = authTokenContext.authToken.appUser?.id
                ?: throw ForbiddenException("Only the primary recipient may decide this Exchange")
            try
            {
                exchangeRecipientService.recordPrimaryDecision(
                    exchange = existingExchange,
                    appUserId = actorId,
                    accepted = newStatus == ExchangeStatus.ACCEPTED_STARTED,
                )
            }
            catch (exception: IllegalArgumentException)
            {
                throw ForbiddenException("Only the primary recipient may decide this Exchange")
            }
        }

        if (newStatus == ExchangeStatus.ACCEPTED_STARTED || newStatus == ExchangeStatus.REJECTED)
        {
            val runningAcceptance = workflowInstanceLookupService
                .findActiveForSubjectAndTrigger(sessionUUID, "exchange.acceptance_pending")
            if (runningAcceptance != null)
            {
                val currentStep = workflowStepInstanceLookupService
                    .findCurrent(runningAcceptance.id, runningAcceptance.currentStepIndex)
                    ?: throw IllegalStateException("Acceptance workflow has no current step for Exchange $sessionUUID")
                val currentUser = authTokenContext.authToken.appUser
                    ?: throw IllegalStateException("No authenticated user in context")
                val decision =
                    if (newStatus == ExchangeStatus.ACCEPTED_STARTED) Decision.APPROVE else Decision.REJECT
                workflowEngineService.recordDecision(
                    stepInstanceId = currentStep.id,
                    decider = PrincipalRef(PrincipalKind.USER, currentUser.id),
                    decision = decision,
                    reason = request.rejectionReason,
                )
                exchangeRepository.updateStatus(sessionUUID, newStatus)
                requestParentLifecycle.apply(
                    sessionUUID,
                    newStatus,
                    false,
                    requestActor(principal, authCtx),
                    previousStatus
                )
                if (newStatus == ExchangeStatus.REJECTED)
                {
                    exchangeRepository.updateEndDate(sessionUUID, Timestamp.from(Instant.now()))
                    shareService.revokeAllForResource(
                        ResourceType.EXCHANGE,
                        sessionUUID,
                        resourceLabel = existingExchange.name
                    )
                }
                request.rejectionReason?.let { exchangeRepository.updateRejectionReason(sessionUUID, it) }
                exchangeRepository.updateLastActivity(sessionUUID, Timestamp.from(Instant.now()))
                val updatedSession = exchangeRepository.findById(sessionUUID)!!
                recordLifecycleTransition(sessionUUID, existingExchange.name, previousStatus, newStatus)
                statusChangeNotifier.sendStatusChangeEmails(updatedSession, newStatus, request.rejectionReason)
                statusChangeNotifier.broadcastStatusChange(updatedSession, newStatus)
                logger.info(
                    "Exchange {}: routed {} decision through acceptance workflow",
                    sessionUUID, newStatus,
                )
                return updatedSession
            }
        }

        if (newStatus == ExchangeStatus.ENDED)
        {
            val exchange = exchangeRepository.findByIdForUpdate(sessionUUID)
                ?: throw ExchangeNotFoundException("Exchange not found")
            val runningEnding = workflowInstanceLookupService
                .findActiveForSubjectAndTrigger(sessionUUID, "exchange.ending")
            if (runningEnding != null)
            {
                logger.info(
                    "Exchange {}: ending workflow {} is already active; holding ENDED write",
                    sessionUUID,
                    runningEnding.id,
                )
                throw WorkflowConflictException(
                    "A completion workflow is already active. The Exchange will be closed when it completes.",
                    WorkflowConflictException.EXCHANGE_ENDING_HELD_BY_WORKFLOW,
                )
            }
            val cancelRemaining = request.cancelRemainingInformationRequests == true
            val endingAccess = RequestAccessContext(principal, authCtx)
            requestCompletion.checkEnding(exchange, cancelRemaining, endingAccess)
            val orgId = exchange.ownerOrganizationId
            val triggerResult = workflowEngineService.trigger(
                TriggerRequest(
                    triggerEvent = "exchange.ending",
                    subjectResourceType = ResourceType.EXCHANGE.name,
                    subjectResourceId = sessionUUID,
                    organizationId = orgId,
                    subjectData = buildMap {
                        exchange.initiator?.id?.let { put("initiatorId", it.toString()) }
                        orgId?.let { put("orgId", it.toString()) }
                    },
                )
            )
            if (triggerResult != null)
            {
                endingIntents.record(sessionUUID, triggerResult.instanceId, cancelRemaining, principal)
                logger.info(
                    "Exchange {}: ending workflow {} started; holding ENDED write",
                    sessionUUID, triggerResult.instanceId,
                )
                throw WorkflowConflictException(
                    "A completion workflow has been started. The Exchange will be closed when it completes.",
                    WorkflowConflictException.EXCHANGE_ENDING_HELD_BY_WORKFLOW,
                )
            }
            requestCompletion.prepareEnding(
                exchange,
                requestActor(principal, authCtx),
                cancelRemaining,
                endingAccess
            )
        }

        if (recipientDecision && newStatus == ExchangeStatus.ACCEPTED_STARTED)
        {
            shareService.activatePendingForResource(
                ResourceType.EXCHANGE,
                sessionUUID,
                exchangeRecipientService.pendingTrustedParticipantShareIds(sessionUUID),
            )
        }
        exchangeRepository.updateStatus(sessionUUID, newStatus)
        requestParentLifecycle.apply(
            sessionUUID,
            newStatus,
            false,
            requestActor(principal, authCtx),
            previousStatus
        )

        if (newStatus == ExchangeStatus.ENDED || newStatus == ExchangeStatus.REJECTED)
        {
            exchangeRepository.updateEndDate(sessionUUID, Timestamp.from(Instant.now()))
        }

        if (
            newStatus == ExchangeStatus.ENDED ||
            newStatus == ExchangeStatus.REJECTED ||
            newStatus == ExchangeStatus.RESCINDED
        )
        {
            shareService.revokeAllForResource(
                ResourceType.EXCHANGE,
                sessionUUID,
                resourceLabel = existingExchange.name
            )
        }

        recordLifecycleTransition(sessionUUID, existingExchange.name, previousStatus, newStatus)
        return null
    }

    private fun requestActor(principal: PrincipalRef, authorization: AuthorizationContext) =
        InformationRequestAuditActor.of(RequestAccessContext(principal, authorization))

    private fun recordLifecycleTransition(
        exchangeId: UUID,
        exchangeName: String?,
        previousStatus: ExchangeStatus,
        newStatus: ExchangeStatus,
        actor: ExchangeLifecycleActor = ExchangeLifecycleActor.person(authTokenContext.authToken.appUser?.id),
    ) = lifecycleAudit.recordTransition(exchangeId, exchangeName, previousStatus, newStatus, actor)
}
