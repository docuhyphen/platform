package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.audit.AuditOwnerScope
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowScope
import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.model.notification.DomainEvent
import com.docuhyphen.app.api.repository.workflow.WorkflowDefinitionRepository
import com.docuhyphen.app.api.service.notification.DomainEventPublisher
import com.docuhyphen.app.api.service.notification.TransactionalEventSink
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import kotlinx.serialization.builtins.MapSerializer
import kotlinx.serialization.builtins.serializer

@ApplicationScoped
class WorkflowInstanceEventPublisher @Inject constructor(
    private val definitionRepository: WorkflowDefinitionRepository,
    @TransactionalEventSink private val eventPublisher: DomainEventPublisher,
)
{
    private val json = WorkflowSpecJson.instance

    fun publishStepAssigned(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        assignees: List<PrincipalRef>,
    )
    {
        if (assignees.isEmpty()) return
        val subjectFields = runCatching {
            instance.subjectDataJson?.let {
                json.decodeFromString(MapSerializer(String.serializer(), String.serializer()), it)
            }
        }.getOrNull() ?: emptyMap()
        val workflowName = runCatching {
            definitionRepository.findById(instance.definitionId)?.name
        }.getOrNull()
        val payload = buildMap {
            put("instanceId", instance.id.toString())
            put("stepInstanceId", step.id.toString())
            put("stepIndex", step.stepIndex.toString())
            put("assignees", assignees.joinToString(",") { "${it.kind.name}:${it.id}" })
            subjectFields["exchangeName"]?.takeIf { it.isNotBlank() }?.let { put("exchangeName", it) }
            subjectFields["initiatorName"]?.takeIf { it.isNotBlank() }?.let { put("initiatorName", it) }
            workflowName?.let { put("workflowName", it) }
        }
        eventPublisher.publish(
            DomainEvent(
                type = "workflow.step_assigned",
                organizationId = instance.organizationId?.toString(),
                subject = instance.subjectResourceType?.let { type ->
                    instance.subjectResourceId?.let { id ->
                        DomainEvent.SubjectRef(type, id.toString())
                    }
                },
                payload = payload,
            ),
            ownerOf(instance),
        )
    }

    fun publishOutcomeEvent(instance: WorkflowInstance, eventType: String)
    {
        val payload = HashMap<String, String>(2)
        payload["instanceId"] = instance.id.toString()
        val subjectFields = runCatching {
            instance.subjectDataJson?.let {
                json.decodeFromString(MapSerializer(String.serializer(), String.serializer()), it)
            }
        }.getOrNull() ?: emptyMap()
        subjectFields["initiatorId"]?.let { payload["initiator"] = "USER:$it" }

        eventPublisher.publish(
            DomainEvent(
                type = eventType,
                organizationId = instance.organizationId?.toString(),
                subject = instance.subjectResourceType?.let { type ->
                    instance.subjectResourceId?.let { id ->
                        DomainEvent.SubjectRef(type, id.toString())
                    }
                },
                payload = payload,
            ),
            ownerOf(instance),
        )
    }

    fun publishEscalated(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        newAssignees: List<PrincipalRef>,
    )
    {
        val subjectFields = runCatching {
            instance.subjectDataJson?.let {
                json.decodeFromString(MapSerializer(String.serializer(), String.serializer()), it)
            }
        }.getOrNull() ?: emptyMap()
        val workflowName = runCatching {
            definitionRepository.findById(instance.definitionId)?.name
        }.getOrNull()
        val payload = mutableMapOf(
            "instanceId" to instance.id.toString(),
            "stepInstanceId" to step.id.toString(),
            "stepIndex" to step.stepIndex.toString(),
        )
        if (newAssignees.isNotEmpty())
        {
            payload["assignees"] = newAssignees.joinToString(",") { "${it.kind.name}:${it.id}" }
        }
        subjectFields["exchangeName"]?.takeIf { it.isNotBlank() }?.let { payload["exchangeName"] = it }
        subjectFields["initiatorName"]?.takeIf { it.isNotBlank() }?.let { payload["initiatorName"] = it }
        workflowName?.let { payload["workflowName"] = it }
        eventPublisher.publish(
            DomainEvent(
                type = "workflow.escalated",
                organizationId = instance.organizationId?.toString(),
                subject = instance.subjectResourceType?.let { type ->
                    instance.subjectResourceId?.let { id ->
                        DomainEvent.SubjectRef(type, id.toString())
                    }
                },
                payload = payload,
            ),
            ownerOf(instance),
        )
    }

    fun publishFailed(instance: WorkflowInstance, code: String)
    {
        val payload = mutableMapOf(
            "instanceId" to instance.id.toString(),
            "failureCode" to code,
        )
        eventPublisher.publish(
            DomainEvent(
                type = "workflow.failed",
                organizationId = instance.organizationId?.toString(),
                subject = instance.subjectResourceType?.let { type ->
                    instance.subjectResourceId?.let { id ->
                        DomainEvent.SubjectRef(type, id.toString())
                    }
                },
                payload = payload,
            ),
            ownerOf(instance),
        )
    }

    private fun ownerOf(instance: WorkflowInstance): AuditOwnerScope {
        instance.organizationId?.let { return AuditOwnerScope.Organization(it) }
        val personalOwner = runCatching { definitionRepository.findById(instance.definitionId) }.getOrNull()
            ?.takeIf { it.scope == WorkflowScope.PERSONAL }
            ?.createdByAppUserId
        return personalOwner?.let(AuditOwnerScope::Personal) ?: AuditOwnerScope.Platform
    }
}
