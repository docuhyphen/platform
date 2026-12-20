package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowInstanceStatus
import com.docuhyphen.app.api.model.entity.WorkflowStepStatus
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class WorkflowInstanceCanceller @Inject constructor(
    private val instanceRepository: WorkflowInstanceRepository,
    private val stepRepository: WorkflowStepInstanceRepository,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowInstanceCanceller::class.java)

    fun cancel(instanceId: UUID, reason: String?)
    {
        val instance = instanceRepository.findByIdForUpdate(instanceId) ?: return
        if (!instance.status.isActive) return
        instance.status = WorkflowInstanceStatus.CANCELLED
        instance.completedAt = Timestamp.from(Instant.now())
        instanceRepository.update(instance)

        stepRepository.findByInstance(instanceId)
            .filter { it.status == WorkflowStepStatus.PENDING }
            .forEach { candidate ->
                val step = stepRepository.findByIdForUpdate(candidate.id) ?: return@forEach
                if (step.status != WorkflowStepStatus.PENDING) return@forEach
                step.status = WorkflowStepStatus.SKIPPED
                step.completedAt = instance.completedAt
                stepRepository.update(step)
            }
        if (reason != null)
        {
            logger.info("Workflow instance {} cancelled: {}", instanceId, reason)
        }
    }

    fun cancelActiveForSubject(subjectResourceType: String, subjectResourceId: UUID, reason: String?): Int {
        val active = instanceRepository.findAllActiveForSubject(subjectResourceType, subjectResourceId)
        active.forEach { cancel(it.id, reason) }
        return active.size
    }
}
