package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepStatus
import com.docuhyphen.app.api.model.workflow.WorkflowStepSpec
import com.docuhyphen.app.api.repository.workflow.WorkflowStepAssigneeRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class WorkflowStepInstanceFactory @Inject constructor(
    private val assigneeRepository: WorkflowStepAssigneeRepository,
)
{
    fun createStepInstance(
        instance: WorkflowInstance,
        index: Int,
        spec: WorkflowStepSpec,
    ): WorkflowStepInstance
    {
        val now = Timestamp.from(Instant.now())
        return WorkflowStepInstance().apply {
            instanceId = instance.id
            stepIndex = index
            stepType = spec.type
            status = WorkflowStepStatus.PENDING
            specSnapshotJson = WorkflowSpecJson.encodeStep(spec)
            addonsStateJson = "{}"
            dueAt = spec.slaMinutes?.let { Timestamp.from(now.toInstant().plusSeconds(it * 60L)) }
            createdAt = now
        }
    }

    fun replaceAssignees(stepInstanceId: UUID, resolved: List<PrincipalRef>)
    {
        assigneeRepository.deleteAllByStepInstanceId(stepInstanceId)
        resolved.forEach { p ->
            assigneeRepository.save(
                com.docuhyphen.app.api.model.entity.WorkflowStepAssignee().apply {
                    this.stepInstanceId = stepInstanceId
                    this.principalKind = p.kind
                    this.principalId = p.id
                }
            )
        }
    }
}
