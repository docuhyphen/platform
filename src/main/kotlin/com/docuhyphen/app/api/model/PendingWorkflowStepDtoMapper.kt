package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.model.workflow.PendingWorkflowStepDto
import java.util.*

object PendingWorkflowStepDtoMapper
{
    fun toDto(
        step: WorkflowStepInstance,
        instance: WorkflowInstance,
        exchangeId: UUID?,
        exchange: Exchange?,
        initiator: AppUser?,
        groupName: String?,
    ): PendingWorkflowStepDto =
        PendingWorkflowStepDto(
            stepInstanceId = step.id.toString(),
            workflowInstanceId = instance.id.toString(),
            stepType = step.stepType.name,
            exchangeId = exchangeId?.toString(),
            name = exchange?.name,
            requestedByEmail = initiator?.email,
            requestedByName = initiator?.person?.let { p ->
                "${p.firstName.orEmpty()} ${p.lastName.orEmpty()}".trim().takeIf { it.isNotBlank() }
            },
            groupName = groupName,
            createdAtEpochMillis = step.createdAt.time,
        )
}
