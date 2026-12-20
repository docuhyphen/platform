package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.workflow.ActionResult
import com.docuhyphen.app.api.model.workflow.PredicateResult
import com.docuhyphen.app.api.model.workflow.WorkflowStepSpec
import com.docuhyphen.app.api.model.workflow.WorkflowSubjectField
import com.docuhyphen.app.api.repository.workflow.WorkflowTriggerEventRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import kotlinx.serialization.builtins.ListSerializer
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant

@ApplicationScoped
class WorkflowStepActivator @Inject constructor(
    private val events: WorkflowInstanceEventPublisher,
    private val transitions: WorkflowTransitionRecorder,
    private val notifier: WorkflowStepNotifier,
    private val conditionPredicateService: ConditionPredicateService,
    private val triggerEventRepository: WorkflowTriggerEventRepository,
    private val actionHandlers: WorkflowActionHandlerRegistry,
    private val counterpartyGate: WorkflowCounterpartyGate,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowStepActivator::class.java)

    private val json = WorkflowSpecJson.instance

    fun activateStep(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        resolved: List<PrincipalRef>,
        routing: WorkflowStepRouting,
    ): List<String>
    {
        return when (spec.type)
        {
            WorkflowStepType.APPROVAL ->
            {
                events.publishStepAssigned(instance, step, resolved)
                emptyList()
            }

            WorkflowStepType.NOTIFICATION -> executeNotificationStep(instance, step, spec, routing)
            WorkflowStepType.CONDITION -> executeConditionStep(instance, step, spec, routing)
            WorkflowStepType.ACTION -> executeActionStep(instance, step, spec, routing)
            WorkflowStepType.WAIT_FOR_COUNTERPARTY_CLEARANCE ->
                executeWaitForCounterpartyStep(instance, step, spec, routing)
        }
    }

    private fun executeNotificationStep(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        routing: WorkflowStepRouting,
    ): List<String>
    {
        val now = Timestamp.from(Instant.now())
        notifier.notifyAssignees(instance, step, spec, now)

        step.status = WorkflowStepStatus.COMPLETED
        step.completedAt = now

        val emitted = mutableListOf<String>()
        spec.onApprove?.emit?.let { emitted += it }
        routing.advanceOrComplete(
            instance,
            spec.onApprove?.nextStep ?: "END",
            now,
            step,
            WorkflowTransitionOutcome.APPROVE,
        )
        return emitted
    }

    private fun executeConditionStep(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        routing: WorkflowStepRouting,
    ): List<String>
    {
        val now = Timestamp.from(Instant.now())
        val subjectData = WorkflowSubjectDataCodec.decodeSubjectData(instance.subjectDataJson)
        val fields = instance.triggerEventSnapshot
            ?.let { triggerEvent -> workflowSubjectFields(triggerEvent) }
            .orEmpty()
        val evaluation = conditionPredicateService.evaluate(spec.predicateExpression, fields, subjectData)
        val result = (evaluation as? PredicateResult.Valid)?.matches == true
        logger.debug(
            "CONDITION step {} evaluated to {} with result category {}",
            step.id,
            result,
            evaluation::class.simpleName
        )

        step.status = WorkflowStepStatus.COMPLETED
        step.completedAt = now

        val outcome = if (result) spec.onTrue else spec.onFalse
        val emitted = mutableListOf<String>()
        outcome?.emit?.let { emitted += it }
        routing.advanceOrComplete(
            instance,
            outcome?.nextStep ?: "END",
            now,
            step,
            if (result) WorkflowTransitionOutcome.TRUE else WorkflowTransitionOutcome.FALSE,
        )
        return emitted
    }

    private fun executeActionStep(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        routing: WorkflowStepRouting,
    ): List<String>
    {
        val now = Timestamp.from(Instant.now())
        val handlerKey = spec.actionHandlerKey

        if (handlerKey == null)
        {
            logger.warn("ACTION step {} has no actionHandlerKey; auto-completing as success", step.id)
            step.status = WorkflowStepStatus.COMPLETED
            step.completedAt = now
            val emitted = mutableListOf<String>()
            spec.onApprove?.emit?.let { emitted += it }
            routing.advanceOrComplete(
                instance,
                spec.onApprove?.nextStep ?: "END",
                now,
                step,
                WorkflowTransitionOutcome.APPROVE,
            )
            return emitted
        }

        val handler = actionHandlers.find(handlerKey)
        if (handler == null)
        {
            logger.error("No WorkflowActionHandler for key '{}'; rejecting step {}", handlerKey, step.id)
            step.status = WorkflowStepStatus.REJECTED
            step.completedAt = now
            instance.status = WorkflowInstanceStatus.REJECTED
            instance.completedAt = now
            transitions.recordTransition(instance, step, toStepIndex = null, WorkflowTransitionOutcome.REJECT)
            val emitted = mutableListOf<String>()
            spec.onReject?.emit?.let { emitted += it }
            routing.emitDefinitionTerminalEvent(instance, success = false)
            return emitted
        }

        val result = runCatching { handler.execute(instance, step) }.getOrElse { e ->
            logger.error("WorkflowActionHandler '{}' threw for step {}: {}", handlerKey, step.id, e.message)
            ActionResult(success = false, reason = e.message)
        }

        val emitted = mutableListOf<String>()
        if (result.success)
        {
            step.status = WorkflowStepStatus.COMPLETED
            step.completedAt = now
            spec.onApprove?.emit?.let { emitted += it }
            routing.advanceOrComplete(
                instance,
                spec.onApprove?.nextStep ?: "END",
                now,
                step,
                WorkflowTransitionOutcome.APPROVE,
            )
        }
        else
        {
            logger.warn("ACTION step {} failed (handler='{}'): {}", step.id, handlerKey, result.reason)
            step.status = WorkflowStepStatus.REJECTED
            step.completedAt = now
            instance.status = WorkflowInstanceStatus.REJECTED
            instance.completedAt = now
            transitions.recordTransition(instance, step, toStepIndex = null, WorkflowTransitionOutcome.REJECT)
            spec.onReject?.emit?.let { emitted += it }
            routing.emitDefinitionTerminalEvent(instance, success = false)
        }
        return emitted
    }

    private fun executeWaitForCounterpartyStep(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        routing: WorkflowStepRouting,
    ): List<String>
    {
        val rt = instance.subjectResourceType ?: return emptyList()
        val rid = instance.subjectResourceId ?: return emptyList()
        val myOrgId = instance.organizationId

        val counterpartyRunning = if (myOrgId != null)
            counterpartyGate.hasBlockingCounterparty(rt, rid, myOrgId)
        else
            false

        if (counterpartyRunning)
        {
            step.status = WorkflowStepStatus.AWAITING_COUNTERPARTY
            logger.info("Step {} parked AWAITING_COUNTERPARTY for Exchange {}", step.id, rid)
            return emptyList()
        }

        val now = java.sql.Timestamp.from(java.time.Instant.now())
        step.status = WorkflowStepStatus.COMPLETED
        step.completedAt = now
        val emitted = mutableListOf<String>()
        spec.onApprove?.emit?.let { emitted += it }
        routing.advanceOrComplete(
            instance,
            spec.onApprove?.nextStep ?: "END",
            now,
            step,
            WorkflowTransitionOutcome.DEFAULT,
        )
        return emitted
    }

    private fun workflowSubjectFields(triggerEvent: String): List<WorkflowSubjectField> =
        triggerEventRepository.findByEventName(triggerEvent)?.subjectFieldsJson?.let { fieldsJson ->
            runCatching {
                json.decodeFromString(ListSerializer(WorkflowSubjectField.serializer()), fieldsJson)
            }.getOrDefault(emptyList())
        }.orEmpty()
}
