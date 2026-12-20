package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.model.entity.WorkflowTransitionOutcome
import java.sql.Timestamp

interface WorkflowStepRouting
{
    fun advanceOrComplete(
        instance: WorkflowInstance,
        nextRef: String,
        now: Timestamp,
        fromStep: WorkflowStepInstance,
        outcome: WorkflowTransitionOutcome,
    )

    fun emitDefinitionTerminalEvent(instance: WorkflowInstance, success: Boolean)
}
