package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.exception.WorkflowStartRefusedException
import com.docuhyphen.app.api.model.entity.WorkflowDefinition
import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowInstanceStatus
import com.docuhyphen.app.api.model.entity.WorkflowStepStatus
import com.docuhyphen.app.api.model.workflow.AssigneeSpec
import com.docuhyphen.app.api.model.workflow.TriggerRequest
import com.docuhyphen.app.api.model.workflow.TriggerResult
import com.docuhyphen.app.api.repository.workflow.WorkflowDefinitionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class WorkflowInstanceStarter @Inject constructor(
    private val definitionRepository: WorkflowDefinitionRepository,
    private val instanceRepository: WorkflowInstanceRepository,
    private val stepRepository: WorkflowStepInstanceRepository,
    private val subscriptionGuard: WorkflowSubscriptionGuard,
    private val subjectDataEnricher: WorkflowSubjectDataEnricher,
    private val applicabilityEvaluator: WorkflowApplicabilityEvaluator,
    private val assigneeResolver: WorkflowAssigneeResolver,
    private val stepInstances: WorkflowStepInstanceFactory,
    private val transitions: WorkflowTransitionRecorder,
    private val progression: WorkflowInstanceProgression,
    private val events: WorkflowInstanceEventPublisher,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowInstanceStarter::class.java)

    fun trigger(request: TriggerRequest): TriggerResult?
    {
        val definitions = definitionsFor(request)
        if (definitions.isEmpty())
        {
            logger.debug(
                "No active workflow definition for trigger={} org={}",
                request.triggerEvent,
                request.organizationId
            )
            return null
        }

        definitions.forEach(::requireStartable)
        definitions.forEach { definition ->
            try {
                subscriptionGuard.requireInstanceStart(definition, request.organizationId)
            } catch (unresolved: IllegalArgumentException) {
                throw WorkflowStartRefusedException(definition.id, WorkflowStartRefusedException.OWNER_UNRESOLVED)
            }
        }
        val enrichedRequest = subjectDataEnricher.enrichSubjectData(request)
        var firstResult: TriggerResult? = null
        for (definition in definitions)
        {
            val result = triggerOne(definition, enrichedRequest)
            if (firstResult == null) firstResult = result
        }
        return firstResult
    }

    private fun definitionsFor(request: TriggerRequest): List<WorkflowDefinition> {
        val personalOwner = request.ownerAppUserId
        return if (request.organizationId == null && personalOwner != null)
            definitionRepository.findAllActiveForPersonalTrigger(request.triggerEvent, personalOwner)
        else definitionRepository.findAllActiveForTrigger(request.triggerEvent, request.organizationId)
    }

    private fun requireStartable(definition: WorkflowDefinition) {
        val spec = try {
            WorkflowSpecJson.decode(definition.stepsJson)
        } catch (unreadable: IllegalArgumentException) {
            throw WorkflowStartRefusedException(definition.id, WorkflowStartRefusedException.SPEC_UNREADABLE)
        }
        val assignees = spec.steps.firstOrNull()?.assignees.orEmpty()
        if (assignees.any { !namesResolvablePrincipal(it) }) {
            throw WorkflowStartRefusedException(definition.id, WorkflowStartRefusedException.ASSIGNEE_INVALID)
        }
    }

    private fun namesResolvablePrincipal(assignee: AssigneeSpec): Boolean = when (assignee) {
        is AssigneeSpec.Principal -> isIdentifier(assignee.principalId)
        is AssigneeSpec.GroupRoleAssignees -> isSubjectReference(assignee.groupIdRef) || isIdentifier(assignee.groupIdRef)
        is AssigneeSpec.OrganizationRoleAssignees ->
            isSubjectReference(assignee.organizationIdRef) || isIdentifier(assignee.organizationIdRef)

        is AssigneeSpec.AppRoleAssignees -> true
    }

    private fun isSubjectReference(reference: String): Boolean = reference.startsWith(SUBJECT_REFERENCE_PREFIX)

    private fun isIdentifier(value: String): Boolean = runCatching { UUID.fromString(value) }.isSuccess

    private fun triggerOne(
        definition: com.docuhyphen.app.api.model.entity.WorkflowDefinition,
        request: TriggerRequest
    ): TriggerResult?
    {
        val spec = WorkflowSpecJson.decode(definition.stepsJson)
        if (spec.steps.isEmpty())
        {
            logger.warn("Workflow definition {} has no steps; skipping", definition.id)
            return null
        }

        if (!applicabilityEvaluator.isApplicable(
                request.subjectResourceType,
                request.subjectResourceId,
                request.organizationId,
                spec.applicability,
                request.subjectData,
            )
        )
        {
            logger.debug(
                "Workflow definition {} skipped: applicability conditions not met for subject {}",
                definition.id, request.subjectResourceId,
            )
            return null
        }

        val instance = WorkflowInstance().apply {
            definitionId = definition.id
            definitionVersion = definition.version
            subjectResourceType = request.subjectResourceType
            subjectResourceId = request.subjectResourceId
            organizationId = request.organizationId
            status = WorkflowInstanceStatus.RUNNING
            currentStepIndex = 0
            subjectDataJson = WorkflowSubjectDataCodec.encodeStringMap(request.subjectData)
            definitionSnapshotJson = definition.stepsJson
            triggerEventSnapshot = definition.triggerEvent
            initiatedByAppUserId = request.initiatedByAppUserId
        }
        instanceRepository.save(instance)

        val firstSpec = spec.steps[0]
        val resolved = assigneeResolver.resolveAll(firstSpec.assignees, instance.subjectDataJson)
        val stepInstance = stepInstances.createStepInstance(instance, 0, firstSpec)
        stepRepository.save(stepInstance)
        stepInstances.replaceAssignees(stepInstance.id, resolved)

        transitions.recordStartTransition(instance, stepInstance.stepIndex)

        if (WorkflowQuorum.quorumUnsatisfiable(firstSpec, resolved.size))
        {
            progression.failInstance(
                instance,
                stepInstance,
                code = WorkflowInstanceProgression.FAILURE_QUORUM_UNSATISFIABLE,
                detail = "trigger: N_OF_M quorum exceeds the ${resolved.size} resolved assignee(s)",
            )
            instanceRepository.update(instance)
            return TriggerResult(
                instanceId = instance.id,
                definitionId = definition.id,
                firstStepInstanceId = stepInstance.id,
                firstStepAssignees = resolved,
            )
        }

        val autoEvents = progression.activateStep(instance, stepInstance, firstSpec, resolved)
        if (stepInstance.status != WorkflowStepStatus.PENDING)
        {
            stepRepository.update(stepInstance)
            autoEvents.forEach { events.publishOutcomeEvent(instance, it) }
        }
        instanceRepository.update(instance)

        return TriggerResult(
            instanceId = instance.id,
            definitionId = definition.id,
            firstStepInstanceId = stepInstance.id,
            firstStepAssignees = resolved,
        )
    }

    private companion object
    {
        const val SUBJECT_REFERENCE_PREFIX = "\$subject."
    }
}
