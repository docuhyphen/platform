package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.entity.SchemaAssignmentSource
import com.docuhyphen.app.api.model.fields.FieldValueWriteCommand
import com.docuhyphen.app.api.model.fields.FieldsResourceRef
import com.docuhyphen.app.api.model.fields.SchemaAssignmentCommand
import com.docuhyphen.app.api.model.fields.SchemaAssignmentOperation
import com.docuhyphen.app.api.resource.model.ExchangeInitiationDto
import com.docuhyphen.app.api.service.fields.FieldsAccessContextFactory
import com.docuhyphen.app.api.service.fields.SchemaAssignmentService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeInitiationFieldsApplier @Inject constructor(
    private val schemaAssignmentService: SchemaAssignmentService,
    private val fieldsAccessContextFactory: FieldsAccessContextFactory,
)
{
    fun applyCreationTimeFields(exchangeId: UUID, dto: ExchangeInitiationDto)
    {
        val rawSchemaId = dto.schemaDefinitionId?.trim()?.takeIf { it.isNotBlank() }
        val fieldValues = dto.fieldValues ?: emptyList()

        if (rawSchemaId == null)
        {
            if (fieldValues.isNotEmpty())
                throw IllegalArgumentException("Field values were supplied without a schema; select a schema first")
            return
        }

        val schemaDefinitionId = try
        {
            UUID.fromString(rawSchemaId)
        }
        catch (e: IllegalArgumentException)
        {
            throw IllegalArgumentException("Invalid schema id: $rawSchemaId")
        }

        val assignmentSource = dto.schemaAssignmentSource
            ?: SchemaAssignmentSource.MANUAL
        val resource = FieldsResourceRef(ResourceType.EXCHANGE.name, exchangeId)
        val access = fieldsAccessContextFactory.current()
        schemaAssignmentService.applySchemaAssignment(
            SchemaAssignmentCommand(
                resource = resource,
                access = access,
                operation = SchemaAssignmentOperation.ASSIGN,
                schemaDefinitionId = schemaDefinitionId,
                source = assignmentSource,
            ),
        )
        if (fieldValues.isNotEmpty())
            schemaAssignmentService.setValues(
                FieldValueWriteCommand(resource = resource, access = access, entries = fieldValues),
            )
    }
}
