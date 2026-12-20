package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepTransition
import com.docuhyphen.app.api.model.entity.WorkflowTransitionOutcome
import com.docuhyphen.app.api.repository.workflow.WorkflowStepTransitionRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.sql.Timestamp
import java.time.Instant

@ApplicationScoped
class WorkflowTransitionRecorder @Inject constructor(
    private val transitionRepository: WorkflowStepTransitionRepository,
)
{
    fun recordStartTransition(instance: WorkflowInstance, firstStepIndex: Int)
    {
        if (transitionRepository.existsStartByInstanceId(instance.id)) return
        transitionRepository.save(
            WorkflowStepTransition().apply {
                instanceId = instance.id
                fromStepInstanceId = null
                fromStepIndex = null
                toStepIndex = firstStepIndex
                outcome = WorkflowTransitionOutcome.DEFAULT
                recordedAt = Timestamp.from(Instant.now())
            }
        )
    }

    fun recordTransition(
        instance: WorkflowInstance,
        fromStep: WorkflowStepInstance,
        toStepIndex: Int?,
        outcome: WorkflowTransitionOutcome,
    )
    {
        if (transitionRepository.existsByFromStepInstanceId(fromStep.id)) return
        val target = toStepIndex
        transitionRepository.save(
            WorkflowStepTransition().apply {
                instanceId = instance.id
                fromStepInstanceId = fromStep.id
                fromStepIndex = fromStep.stepIndex
                this.toStepIndex = target
                this.outcome = outcome
                recordedAt = Timestamp.from(Instant.now())
            }
        )
    }
}
