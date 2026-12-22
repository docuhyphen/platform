package com.docuhyphen.app.api.model.api

import kotlinx.serialization.Serializable

@Serializable
data class ExternalIdentityResolutionRequest(val email: String?)
