package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.VariableDefinitionDto
import com.docuhyphen.app.api.model.entity.VariableDefinition

object VariableDefinitionDtoMapper {
    fun toDto(variable: VariableDefinition): VariableDefinitionDto = VariableDefinitionDto(
        id = variable.id,
        key = variable.key,
        defaultValue = variable.defaultValue,
        scope = variable.scope.name,
        organizationId = variable.organizationId,
        createdByAppUserId = variable.createdByAppUserId,
        isActive = variable.isActive,
        createdAt = variable.createdAt,
    )
}
