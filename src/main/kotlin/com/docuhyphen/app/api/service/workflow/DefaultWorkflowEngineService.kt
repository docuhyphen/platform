package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.exception.SubscriptionDenialException
import com.docuhyphen.app.api.exception.WorkflowStartRefusedException
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.workflow.*
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import java.sql.Timestamp
import java.util.*

@ApplicationScoped
class DefaultWorkflowEngineService @Inject constructor(
    private val instanceStarter: WorkflowInstanceStarter,
    private val decisionRecorder: WorkflowStepDecisionRecorder,
    private val overdueStepEscalator: WorkflowOverdueStepEscalator,
    private val instanceCanceller: WorkflowInstanceCanceller,
    private val stepQueryService: WorkflowStepQueryService,
) : WorkflowEngineService
{
    @Transactional(dontRollbackOn = [SubscriptionDenialException::class, WorkflowStartRefusedException::class])
    override fun trigger(request: TriggerRequest): TriggerResult? = instanceStarter.trigger(request)

    @Transactional
    override fun recordDecision(
        stepInstanceId: UUID,
        decider: PrincipalRef,
        decision: Decision,
        reason: String?,
    ): DecisionResult = decisionRecorder.recordDecision(stepInstanceId, decider, decision, reason)

    @Transactional
    override fun escalateOverdue(now: Timestamp): Int = overdueStepEscalator.escalateOverdue(now)

    @Transactional
    override fun cancel(instanceId: UUID, reason: String?) = instanceCanceller.cancel(instanceId, reason)

    @Transactional
    override fun cancelActiveForSubject(subjectResourceType: String, subjectResourceId: UUID, reason: String?): Int =
        instanceCanceller.cancelActiveForSubject(subjectResourceType, subjectResourceId, reason)

    override fun decisionsOf(instanceId: UUID): List<WorkflowDecisionRecord> =
        stepQueryService.decisionsOf(instanceId)

    override fun listPendingForUser(appUserId: UUID): List<PendingWorkflowStepDto> =
        stepQueryService.listPendingForUser(appUserId)
}
