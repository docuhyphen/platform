package com.docuhyphen.app.api.service.variable

object SequenceValueFormatter
{
    fun format(value: Long, padWidth: Int, prefix: String?, suffix: String?): String
    {
        val padded = if (padWidth > 0) value.toString().padStart(padWidth, '0') else value.toString()
        return "${prefix ?: ""}$padded${suffix ?: ""}"
    }
}
