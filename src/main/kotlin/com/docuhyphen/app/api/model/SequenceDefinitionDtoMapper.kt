package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.SequenceDefinitionDto
import com.docuhyphen.app.api.model.entity.SequenceDefinition
import com.docuhyphen.app.api.service.variable.SequenceValueFormatter

object SequenceDefinitionDtoMapper {
    fun toDto(sequence: SequenceDefinition): SequenceDefinitionDto = SequenceDefinitionDto(
        id = sequence.id,
        organizationId = sequence.organizationId,
        name = sequence.name,
        key = sequence.key,
        currentValue = sequence.currentValue,
        padWidth = sequence.padWidth,
        prefix = sequence.prefix,
        suffix = sequence.suffix,
        resetPeriod = sequence.resetPeriod.name,
        lastResetAt = sequence.lastResetAt,
        isActive = sequence.isActive,
        createdByAppUserId = sequence.createdByAppUserId,
        createdAt = sequence.createdAt,
        previewValue = SequenceValueFormatter.format(
            sequence.currentValue + 1,
            sequence.padWidth,
            sequence.prefix,
            sequence.suffix,
        ),
    )
}
