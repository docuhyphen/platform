package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.DocumentType
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import java.io.File

object ExchangeDocumentValidation
{
    fun validateTitle(title: String?)
    {
        title ?: throw IllegalArgumentException("Title cannot be null")
    }

    fun validateFileAndExtension(file: File?, extension: String?, restrictedType: DocumentType?)
    {
        file ?: throw IllegalArgumentException("File cannot be null")
        extension ?: throw IllegalArgumentException("Extension cannot be null")

        val cleanExtension = if (extension.startsWith(".")) extension else ".$extension"

        val documentType = DocumentType.fromFileExtension(cleanExtension)
            ?: throw IllegalArgumentException("Unsupported file extension: $cleanExtension")

        if (restrictedType != null && documentType != restrictedType)
        {
            throw IllegalArgumentException("File type must be ${DocumentType.toFileExtension(restrictedType)}")
        }

        val maxSizeBytes = 52_428_800L
        if (file.length() > maxSizeBytes)
        {
            throw IllegalArgumentException("File is too large. Maximum size allowed is 50MB")
        }

        if (file.length() == 0L)
        {
            throw IllegalArgumentException("File cannot be empty")
        }

        val minSizeBytes = 100L
        if (file.length() < minSizeBytes)
        {
            throw IllegalArgumentException("File is too small. Minimum size required is 100 bytes")
        }

    }

    fun validateSessionMutability(exchange: Exchange)
    {
        if (exchange.status != ExchangeStatus.INITIATED &&
            exchange.status != ExchangeStatus.ACCEPTED_STARTED
        )
        {
            throw IllegalArgumentException("Exchange is not editable")
        }
    }

    fun validateDocumentTypeRestriction(type: DocumentType?, restrictedType: DocumentType?)
    {
        if (type != null && restrictedType != null && type != restrictedType)
        {
            throw IllegalArgumentException("Document type must match restricted type")
        }
    }
}
