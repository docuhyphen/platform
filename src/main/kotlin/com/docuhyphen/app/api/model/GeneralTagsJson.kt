package com.docuhyphen.app.api.model

import kotlinx.serialization.builtins.ListSerializer
import kotlinx.serialization.builtins.serializer
import kotlinx.serialization.json.Json

object GeneralTagsJson
{
    private val json = Json { ignoreUnknownKeys = true }
    private val serializer = ListSerializer(String.serializer())

    fun decode(tagsJson: String): List<String> =
        runCatching { json.decodeFromString(serializer, tagsJson) }.getOrDefault(emptyList())

    fun encode(tags: List<String>): String = json.encodeToString(serializer, tags)
}
