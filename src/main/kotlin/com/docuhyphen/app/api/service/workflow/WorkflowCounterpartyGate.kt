package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowStepStatus
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class WorkflowCounterpartyGate @Inject constructor(
    private val instanceRepository: WorkflowInstanceRepository,
    private val stepRepository: WorkflowStepInstanceRepository,
)
{
    fun hasBlockingCounterparty(resourceType: String, resourceId: UUID, organizationId: UUID): Boolean =
        instanceRepository.findForSubjectExcludingOrg(resourceType, resourceId, organizationId)
            .any { counterparty ->
                if (!counterparty.status.isActive) return@any false
                val current = stepRepository.findCurrent(counterparty.id, counterparty.currentStepIndex)
                current?.status != WorkflowStepStatus.AWAITING_COUNTERPARTY
            }
}
