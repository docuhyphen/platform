package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.workflow.WorkflowSpec
import com.docuhyphen.app.api.model.workflow.WorkflowStepSpec
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant

@ApplicationScoped
class WorkflowInstanceProgression @Inject constructor(
    private val stepRepository: WorkflowStepInstanceRepository,
    private val assigneeResolver: WorkflowAssigneeResolver,
    private val stepInstances: WorkflowStepInstanceFactory,
    private val transitions: WorkflowTransitionRecorder,
    private val events: WorkflowInstanceEventPublisher,
    private val stepActivator: WorkflowStepActivator,
    private val counterpartySweepScheduler: WorkflowCounterpartySweepScheduler,
) : WorkflowStepRouting
{
    private val logger = LoggerFactory.getLogger(WorkflowInstanceProgression::class.java)

    fun activateStep(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        resolved: List<PrincipalRef>,
    ): List<String> = stepActivator.activateStep(instance, step, spec, resolved, this)

    override fun advanceOrComplete(
        instance: WorkflowInstance,
        nextRef: String,
        now: Timestamp,
        fromStep: WorkflowStepInstance,
        outcome: WorkflowTransitionOutcome,
    )
    {
        if (nextRef.equals("END", ignoreCase = true))
        {
            transitions.recordTransition(instance, fromStep, toStepIndex = null, outcome)
            instance.status = WorkflowInstanceStatus.COMPLETED
            instance.completedAt = now
            emitDefinitionTerminalEvent(instance, success = true)
        }
        else
        {
            val nextIndex = nextRef.toIntOrNull()
            if (nextIndex == null)
            {
                failInstance(
                    instance,
                    fromStep,
                    code = FAILURE_ROUTE_INVALID,
                    detail = "advanceOrComplete: route target '$nextRef' is neither END nor a step index",
                )
            }
            else
            {
                advanceToStep(instance, nextIndex, fromStep, outcome)
            }
        }
    }

    private fun advanceToStep(
        instance: WorkflowInstance,
        nextIndex: Int,
        fromStep: WorkflowStepInstance,
        outcome: WorkflowTransitionOutcome,
    )
    {
        val spec = instanceExecutionSpec(instance)
        if (spec == null)
        {
            failInstance(
                instance,
                fromStep,
                code = snapshotFailureCode(instance),
                detail = "advanceToStep(index=$nextIndex): execution snapshot is ${snapshotFailureCode(instance)}",
            )
            return
        }
        if (nextIndex !in spec.steps.indices)
        {
            failInstance(
                instance,
                fromStep,
                code = FAILURE_ROUTE_INVALID,
                detail = "advanceToStep: target index $nextIndex is outside 0..${spec.steps.size - 1}",
            )
            return
        }
        transitions.recordTransition(instance, fromStep, toStepIndex = nextIndex, outcome)
        instance.currentStepIndex = nextIndex
        val nextSpec = spec.steps[nextIndex]
        val resolved = assigneeResolver.resolveAll(nextSpec.assignees, instance.subjectDataJson)
        val newStep = stepInstances.createStepInstance(instance, nextIndex, nextSpec)
        stepRepository.save(newStep)
        stepInstances.replaceAssignees(newStep.id, resolved)

        if (WorkflowQuorum.quorumUnsatisfiable(nextSpec, resolved.size))
        {
            failInstance(
                instance,
                newStep,
                code = FAILURE_QUORUM_UNSATISFIABLE,
                detail = "advanceToStep: N_OF_M quorum exceeds the ${resolved.size} resolved assignee(s)",
            )
            return
        }

        val autoEvents = activateStep(instance, newStep, nextSpec, resolved)
        if (newStep.status != WorkflowStepStatus.PENDING)
        {
            stepRepository.update(newStep)
            autoEvents.forEach { events.publishOutcomeEvent(instance, it) }
        }
    }

    private fun instanceExecutionSpec(instance: WorkflowInstance): WorkflowSpec?
    {
        val snapshot = instance.definitionSnapshotJson
        if (snapshot.isNullOrBlank()) return null
        return runCatching { WorkflowSpecJson.decode(snapshot) }.getOrNull()
    }

    private fun snapshotFailureCode(instance: WorkflowInstance): String =
        if (instance.definitionSnapshotJson.isNullOrBlank()) FAILURE_SNAPSHOT_MISSING else FAILURE_SNAPSHOT_CORRUPT

    fun failInstance(
        instance: WorkflowInstance,
        fromStep: WorkflowStepInstance,
        code: String,
        detail: String,
    )
    {
        val now = Timestamp.from(Instant.now())
        transitions.recordTransition(instance, fromStep, toStepIndex = null, WorkflowTransitionOutcome.FAILED)
        instance.status = WorkflowInstanceStatus.FAILED
        instance.failureCode = code
        instance.failureDetail = detail
        instance.completedAt = now
        logger.error(
            "Workflow instance {} FAILED ({}) at step index {}: {}",
            instance.id, code, fromStep.stepIndex, detail,
        )
        events.publishFailed(instance, code)
    }

    override fun emitDefinitionTerminalEvent(instance: WorkflowInstance, success: Boolean)
    {
        val explicit = instanceExecutionSpec(instance)
            ?.let { if (success) it.onComplete else it.onReject }
            ?.takeIf { it.isNotBlank() }

        val event = explicit ?: defaultTerminalEvent(instance.triggerEventSnapshot, success)
        event?.let { events.publishOutcomeEvent(instance, it) }

        val rt = instance.subjectResourceType
        val rid = instance.subjectResourceId
        if (rt != null && rid != null) counterpartySweepScheduler.scheduleCounterpartySweep(rt, rid)
    }

    private fun defaultTerminalEvent(triggerEvent: String?, success: Boolean): String? =
        when (triggerEvent)
        {
            "exchange.acceptance_pending" -> if (success) "exchange.activated" else "session.rejected"
            "exchange.draft_submitted" -> if (success) "exchange.draft_approved" else "session.rejected"
            "exchange.ending" -> if (success) "exchange.ended_confirmed" else null
            else -> null
        }

    companion object
    {
        const val FAILURE_SNAPSHOT_MISSING = "SNAPSHOT_MISSING"

        const val FAILURE_SNAPSHOT_CORRUPT = "SNAPSHOT_CORRUPT"

        const val FAILURE_ROUTE_INVALID = "ROUTE_INVALID"

        const val FAILURE_QUORUM_UNSATISFIABLE = "QUORUM_UNSATISFIABLE"
    }
}
