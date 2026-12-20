package com.docuhyphen.app.api.service.auth.idp

import tools.jackson.core.type.TypeReference
import tools.jackson.databind.json.JsonMapper

object OAuthJsonParser
{
    private val objectMapper = JsonMapper()

    private val mapTypeRef = object : TypeReference<Map<String, Any?>>()
    {}

    fun parseJsonToMap(json: String): Map<String, Any?>
    {
        return objectMapper.readValue(json, mapTypeRef) ?: emptyMap()
    }
}
