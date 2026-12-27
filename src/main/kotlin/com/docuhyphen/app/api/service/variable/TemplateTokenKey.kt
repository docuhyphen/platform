package com.docuhyphen.app.api.service.variable

object TemplateTokenKey
{
    private val FORMAT = Regex("^[A-Z0-9_]{1,64}$")

    fun normalize(raw: String): String? = raw.trim().uppercase().takeIf(FORMAT::matches)
}
