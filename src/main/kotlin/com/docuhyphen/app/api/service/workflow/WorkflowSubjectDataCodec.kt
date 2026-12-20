package com.docuhyphen.app.api.service.workflow

import kotlinx.serialization.builtins.MapSerializer
import kotlinx.serialization.builtins.serializer

object WorkflowSubjectDataCodec
{
    private val json = WorkflowSpecJson.instance

    fun decodeSubjectData(jsonStr: String?): Map<String, String>
    {
        if (jsonStr.isNullOrBlank()) return emptyMap()
        return try
        {
            val obj = json.parseToJsonElement(jsonStr) as? kotlinx.serialization.json.JsonObject ?: return emptyMap()
            obj.entries.mapNotNull { (k, v) ->
                val prim = v as? kotlinx.serialization.json.JsonPrimitive ?: return@mapNotNull null
                k to prim.content
            }.toMap()
        }
        catch (_: Exception)
        {
            emptyMap()
        }
    }

    fun encodeStringMap(map: Map<String, String>): String =
        json.encodeToString(MapSerializer(String.serializer(), String.serializer()), map)
}
