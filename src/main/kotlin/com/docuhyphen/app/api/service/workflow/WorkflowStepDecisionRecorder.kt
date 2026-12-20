package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.WorkflowInstanceStatus
import com.docuhyphen.app.api.model.entity.WorkflowStepStatus
import com.docuhyphen.app.api.model.entity.WorkflowTransitionOutcome
import com.docuhyphen.app.api.model.notification.NotificationReadCriteria
import com.docuhyphen.app.api.model.workflow.DecisionResult
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepAssigneeRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepDecisionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import com.docuhyphen.app.api.service.notification.InAppNotificationService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class WorkflowStepDecisionRecorder @Inject constructor(
    private val instanceRepository: WorkflowInstanceRepository,
    private val stepRepository: WorkflowStepInstanceRepository,
    private val assigneeRepository: WorkflowStepAssigneeRepository,
    private val decisionRepository: WorkflowStepDecisionRepository,
    private val inAppNotificationService: InAppNotificationService,
    private val transitions: WorkflowTransitionRecorder,
    private val progression: WorkflowInstanceProgression,
    private val events: WorkflowInstanceEventPublisher,
)
{
    fun recordDecision(
        stepInstanceId: UUID,
        decider: PrincipalRef,
        decision: Decision,
        reason: String?,
    ): DecisionResult
    {
        val parentInstanceId = stepRepository.findInstanceIdById(stepInstanceId)
            ?: throw IllegalArgumentException("Step instance $stepInstanceId not found")
        val instance = instanceRepository.findByIdForUpdate(parentInstanceId)
            ?: throw IllegalStateException("Workflow instance $parentInstanceId missing")
        val step = stepRepository.findByIdForUpdate(stepInstanceId)
            ?: throw IllegalArgumentException("Step instance $stepInstanceId not found")

        val assignees = assigneeRepository.findAllByStepInstanceId(step.id)
        if (assignees.none { it.principalKind == decider.kind && it.principalId == decider.id })
        {
            throw IllegalStateException("Decider ${decider.kind}/${decider.id} is not an assignee of step $stepInstanceId")
        }
        markWorkflowAssignmentNotificationRead(decider, step.id)

        if (step.status != WorkflowStepStatus.PENDING || !instance.status.isActive)
        {
            return DecisionResult(
                instanceId = instance.id,
                stepInstanceId = step.id,
                stepStatus = step.status,
                instanceStatus = instance.status,
                emittedEvents = emptyList(),
            )
        }

        val now = Timestamp.from(Instant.now())

        val priorDecision = decisionRepository.findByStepAndPrincipal(step.id, decider.kind, decider.id)
        if (priorDecision != null)
        {
            priorDecision.decision = decision.name
            priorDecision.reason = reason
            priorDecision.decidedAt = now
            decisionRepository.update(priorDecision)
        }
        else
        {
            decisionRepository.save(
                com.docuhyphen.app.api.model.entity.WorkflowStepDecision().apply {
                    this.stepInstanceId = step.id
                    this.principalKind = decider.kind
                    this.principalId = decider.id
                    this.decision = decision.name
                    this.reason = reason
                    this.decidedAt = now
                }
            )
        }
        val approvals = decisionRepository.findAllByStepInstanceId(step.id)
            .count { it.decision == Decision.APPROVE.name }

        val spec = WorkflowSpecJson.decodeStep(step.specSnapshotJson)
        val emitted = mutableListOf<String>()

        if (decision == Decision.REJECT)
        {
            step.status = WorkflowStepStatus.REJECTED
            step.completedAt = now
            instance.status = WorkflowInstanceStatus.REJECTED
            instance.completedAt = now
            transitions.recordTransition(instance, step, toStepIndex = null, WorkflowTransitionOutcome.REJECT)
            spec.onReject?.emit?.let { emitted += it }
            progression.emitDefinitionTerminalEvent(instance, success = false)
        }
        else if (WorkflowQuorum.quorumMet(approvals, spec.quorum, assigneeTotal = assignees.size))
        {
            step.status = WorkflowStepStatus.APPROVED
            step.completedAt = now
            spec.onApprove?.emit?.let { emitted += it }
            progression.advanceOrComplete(
                instance,
                spec.onApprove?.nextStep ?: "END",
                now,
                step,
                WorkflowTransitionOutcome.APPROVE,
            )
        }

        stepRepository.update(step)
        instanceRepository.update(instance)

        emitted.forEach { events.publishOutcomeEvent(instance, it) }

        return DecisionResult(
            instanceId = instance.id,
            stepInstanceId = step.id,
            stepStatus = step.status,
            instanceStatus = instance.status,
            emittedEvents = emitted,
        )
    }

    private fun markWorkflowAssignmentNotificationRead(decider: PrincipalRef, stepInstanceId: UUID)
    {
        if (decider.kind != PrincipalKind.USER)
        {
            return
        }

        inAppNotificationService.markAsRead(
            appUserId = decider.id,
            criteria = NotificationReadCriteria(
                eventTypes = setOf("workflow.step_assigned", "workflow.escalated"),
                data = mapOf("stepInstanceId" to stepInstanceId.toString()),
            ),
        )
    }
}
