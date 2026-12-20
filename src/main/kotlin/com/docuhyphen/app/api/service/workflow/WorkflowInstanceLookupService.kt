package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class WorkflowInstanceLookupService @Inject constructor(
    private val instanceRepository: WorkflowInstanceRepository,
) {
    fun findActiveForSubjectAndTrigger(subjectResourceId: UUID, triggerEvent: String): WorkflowInstance? =
        instanceRepository.findActiveForSubjectAndTrigger(subjectResourceId, triggerEvent)

    fun findAllActiveForSubject(resourceType: String, resourceId: UUID): List<WorkflowInstance> =
        instanceRepository.findAllActiveForSubject(resourceType, resourceId)
}
