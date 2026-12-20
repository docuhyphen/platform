package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowInstanceStatus
import com.docuhyphen.app.api.model.entity.WorkflowStepStatus
import com.docuhyphen.app.api.model.entity.WorkflowTransitionOutcome
import com.docuhyphen.app.api.model.workflow.EscalationAction
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp

@ApplicationScoped
class WorkflowOverdueStepEscalator @Inject constructor(
    private val instanceRepository: WorkflowInstanceRepository,
    private val stepRepository: WorkflowStepInstanceRepository,
    private val assigneeResolver: WorkflowAssigneeResolver,
    private val addonProcessor: WorkflowStepAddonProcessor,
    private val stepInstances: WorkflowStepInstanceFactory,
    private val transitions: WorkflowTransitionRecorder,
    private val progression: WorkflowInstanceProgression,
    private val events: WorkflowInstanceEventPublisher,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowOverdueStepEscalator::class.java)

    fun escalateOverdue(now: Timestamp): Int
    {
        stepRepository.findAllPending().forEach { candidate ->
            val instance = instanceRepository.findByIdForUpdate(candidate.instanceId) ?: return@forEach
            if (!instance.status.isActive) return@forEach
            val step = stepRepository.findByIdForUpdate(candidate.id) ?: return@forEach
            if (step.status != WorkflowStepStatus.PENDING) return@forEach
            val spec = WorkflowSpecJson.decodeStep(step.specSnapshotJson)
            if (spec.addons.isNotEmpty())
            {
                addonProcessor.processAddons(step, spec, now, instance)
            }
        }

        val overdue = stepRepository.findPendingDueBefore(now)
        if (overdue.isEmpty()) return 0

        var escalated = 0
        for (candidate in overdue)
        {
            val instance = instanceRepository.findByIdForUpdate(candidate.instanceId) ?: continue
            if (!instance.status.isActive) continue
            val step = stepRepository.findByIdForUpdate(candidate.id) ?: continue
            if (step.status != WorkflowStepStatus.PENDING) continue
            if (step.escalatedAt != null) continue

            val spec = WorkflowSpecJson.decodeStep(step.specSnapshotJson)
            val escalation = spec.escalation
            when (escalation?.afterSlaBreach)
            {
                EscalationAction.AUTO_REJECT ->
                {
                    step.status = WorkflowStepStatus.REJECTED
                    step.completedAt = now
                    instance.status = WorkflowInstanceStatus.REJECTED
                    instance.completedAt = now
                    transitions.recordTransition(instance, step, toStepIndex = null, WorkflowTransitionOutcome.REJECT)
                    spec.onReject?.emit?.let { events.publishOutcomeEvent(instance, it) }
                    progression.emitDefinitionTerminalEvent(instance, success = false)
                }

                EscalationAction.AUTO_APPROVE ->
                {
                    step.status = WorkflowStepStatus.APPROVED
                    step.completedAt = now
                    spec.onApprove?.emit?.let { events.publishOutcomeEvent(instance, it) }
                    progression.advanceOrComplete(
                        instance,
                        spec.onApprove?.nextStep ?: "END",
                        now,
                        step,
                        WorkflowTransitionOutcome.APPROVE
                    )
                }

                EscalationAction.ESCALATE, null ->
                {
                    val targets = escalation?.escalateTo
                        ?.let { assigneeResolver.resolveAll(it, instance.subjectDataJson) }
                        ?: emptyList()
                    if (targets.isNotEmpty())
                    {
                        stepInstances.replaceAssignees(step.id, targets)
                        step.dueAt = spec.slaMinutes?.let { Timestamp.from(now.toInstant().plusSeconds(it * 60L)) }
                    }
                    instance.status = WorkflowInstanceStatus.ESCALATED
                    events.publishEscalated(instance, step, targets)
                }
            }
            step.escalatedAt = now
            stepRepository.update(step)
            instanceRepository.update(instance)
            escalated++
        }
        logger.info("Escalated {} overdue workflow steps", escalated)
        return escalated
    }
}
