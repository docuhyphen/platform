package com.docuhyphen.app.api.model.api

import kotlinx.serialization.Serializable

@Serializable
data class WorkflowDecisionRequest(
    val decision: String? = null,
    val reason: String? = null,
)
