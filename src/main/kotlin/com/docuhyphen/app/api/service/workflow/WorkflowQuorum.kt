package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowStepType
import com.docuhyphen.app.api.model.workflow.QuorumSpec
import com.docuhyphen.app.api.model.workflow.WorkflowStepSpec

object WorkflowQuorum
{
    fun quorumUnsatisfiable(spec: WorkflowStepSpec, resolvedCount: Int): Boolean
    {
        if (spec.type != WorkflowStepType.APPROVAL) return false
        val quorum = spec.quorum
        return quorum is QuorumSpec.NOfM && quorum.n > resolvedCount
    }

    fun quorumMet(
        approvals: Int,
        quorum: QuorumSpec,
        assigneeTotal: Int,
    ): Boolean
    {
        return when (quorum)
        {
            is QuorumSpec.Any -> approvals >= 1
            is QuorumSpec.All -> approvals >= assigneeTotal && assigneeTotal > 0
            is QuorumSpec.NOfM -> approvals >= quorum.n
        }
    }
}
