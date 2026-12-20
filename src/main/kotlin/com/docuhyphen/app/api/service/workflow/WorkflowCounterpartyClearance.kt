package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowStepStatus
import com.docuhyphen.app.api.model.entity.WorkflowTransitionOutcome
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import org.slf4j.LoggerFactory

@ApplicationScoped
class WorkflowCounterpartyClearance @Inject constructor(
    private val instanceRepository: WorkflowInstanceRepository,
    private val stepRepository: WorkflowStepInstanceRepository,
    private val counterpartyGate: WorkflowCounterpartyGate,
    private val progression: WorkflowInstanceProgression,
    private val events: WorkflowInstanceEventPublisher,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowCounterpartyClearance::class.java)

    @Transactional(Transactional.TxType.REQUIRES_NEW)
    fun unblockWaitingCounterpartySteps(resourceType: String, resourceId: java.util.UUID)
    {
        val waiting = stepRepository.findAwaitingCounterpartyForSubject(resourceType, resourceId)
        if (waiting.isEmpty()) return

        for (candidate in waiting)
        {
            val parentInstance = instanceRepository.findByIdForUpdate(candidate.instanceId) ?: continue
            if (!parentInstance.status.isActive) continue
            val step = stepRepository.findByIdForUpdate(candidate.id) ?: continue
            if (step.status != WorkflowStepStatus.AWAITING_COUNTERPARTY) continue

            val myOrgId = parentInstance.organizationId
            val counterpartyRunning = if (myOrgId != null)
                counterpartyGate.hasBlockingCounterparty(resourceType, resourceId, myOrgId)
            else
                false

            if (!counterpartyRunning)
            {
                val now = java.sql.Timestamp.from(java.time.Instant.now())
                val spec = WorkflowSpecJson.decodeStep(step.specSnapshotJson)
                step.status = WorkflowStepStatus.COMPLETED
                step.completedAt = now
                stepRepository.update(step)

                val emitted = mutableListOf<String>()
                spec.onApprove?.emit?.let { emitted += it }
                progression.advanceOrComplete(
                    parentInstance,
                    spec.onApprove?.nextStep ?: "END",
                    now,
                    step,
                    WorkflowTransitionOutcome.DEFAULT
                )
                instanceRepository.update(parentInstance)
                emitted.forEach { events.publishOutcomeEvent(parentInstance, it) }
                logger.info("Unblocked AWAITING_COUNTERPARTY step {} for instance {}", step.id, parentInstance.id)
            }
        }
    }
}
