package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class WorkflowStepInstanceLookupService @Inject constructor(
    private val stepRepository: WorkflowStepInstanceRepository,
) {
    fun findCurrent(instanceId: UUID, stepIndex: Int): WorkflowStepInstance? =
        stepRepository.findCurrent(instanceId, stepIndex)
}
