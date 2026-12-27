package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.CommunicationDto
import com.docuhyphen.app.api.model.entity.Communication

object CommunicationDtoMapper
{
    fun toDto(communication: Communication): CommunicationDto = CommunicationDto(
        id = communication.id,
        name = communication.name,
        summary = communication.summary,
        description = communication.description,
        scope = communication.scope.name,
        organizationId = communication.organizationId,
        createdByAppUserId = communication.createdByAppUserId,
        subject = communication.subject,
        body = communication.body,
        generalTags = GeneralTagsJson.decode(communication.generalTags),
        isActive = communication.isActive,
        isPublished = communication.isPublished,
        isTemplate = communication.isTemplate,
        sourceTemplateId = communication.sourceTemplateId,
        createdAt = communication.createdAt,
        updatedAt = communication.updatedAt,
    )
}
