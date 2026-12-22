package com.docuhyphen.app.api.service.blueprint

import com.docuhyphen.app.api.model.blueprint.BlueprintDocumentInstantiationDefault
import com.docuhyphen.app.api.model.dto.BlueprintDocumentConfig
import com.docuhyphen.app.api.model.dto.BlueprintFieldDefaultConfig
import com.docuhyphen.app.api.model.dto.BlueprintParticipantConfig
import com.docuhyphen.app.api.model.entity.BlueprintDocumentDefault
import com.docuhyphen.app.api.model.entity.BlueprintFieldDefault
import com.docuhyphen.app.api.model.entity.BlueprintParticipantDefault
import com.docuhyphen.app.api.model.entity.BlueprintScope
import com.docuhyphen.app.api.model.entity.DocumentLibraryEntry
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.repository.blueprint.BlueprintDocumentDefaultRepository
import com.docuhyphen.app.api.repository.blueprint.BlueprintFieldDefaultRepository
import com.docuhyphen.app.api.repository.blueprint.BlueprintParticipantDefaultRepository
import com.docuhyphen.app.api.service.documentlibrary.DocumentLibraryEntryService
import com.docuhyphen.app.api.service.fields.SchemaDefinitionService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import java.util.*

@ApplicationScoped
class BlueprintDefaultsService @Inject constructor(
    private val documentDefaultRepository: BlueprintDocumentDefaultRepository,
    private val participantDefaultRepository: BlueprintParticipantDefaultRepository,
    private val fieldDefaultRepository: BlueprintFieldDefaultRepository,
    private val documentLibraryEntryService: DocumentLibraryEntryService,
    private val schemaDefinitionService: SchemaDefinitionService,
)
{
    private val json = Json { ignoreUnknownKeys = true; encodeDefaults = true }

    fun replaceDocuments(blueprintId: UUID, docs: List<BlueprintDocumentConfig>)
    {
        documentDefaultRepository.deleteAllByBlueprintDefinitionId(blueprintId)
        docs.forEachIndexed { idx, doc ->
            documentDefaultRepository.save(
                BlueprintDocumentDefault().apply {
                    this.blueprintDefinitionId = blueprintId
                    this.title = doc.title
                    this.restrictedType = doc.restrictedType
                    this.restrictType = doc.restrictType
                    this.required = doc.required
                    this.libraryDocumentId = doc.libraryDocumentId
                    this.displayOrder = idx
                }
            )
        }
    }

    fun replaceParticipants(blueprintId: UUID, participants: List<BlueprintParticipantConfig>)
    {
        participantDefaultRepository.deleteAllByBlueprintDefinitionId(blueprintId)
        participants.forEachIndexed { idx, p ->
            participantDefaultRepository.save(
                BlueprintParticipantDefault().apply {
                    this.blueprintDefinitionId = blueprintId
                    this.principalKind = p.principalKind
                    this.principalId = p.principalId
                    this.roleName = p.roleName
                    this.displayOrder = idx
                }
            )
        }
    }

    fun replaceFieldDefaults(
        blueprintId: UUID,
        schemaDefinitionId: UUID?,
        defaults: List<BlueprintFieldDefaultConfig>,
    )
    {
        fieldDefaultRepository.deleteAllByBlueprintDefinitionId(blueprintId)
        val nonEmpty = defaults.filter { it.value != null && it.value !is JsonNull }
        if (nonEmpty.isEmpty()) return
        if (schemaDefinitionId == null)
            throw IllegalArgumentException("Field defaults were supplied without a schema; select a schema first")

        val validated = schemaDefinitionService.validateDefaultsForSchema(
            schemaDefinitionId,
            nonEmpty.map { it.fieldDefinitionId to it.value!! },
            ResourceType.EXCHANGE.name,
        ).associateBy { it.fieldDefinitionId }

        nonEmpty.forEachIndexed { idx, default ->
            val resolved = validated[default.fieldDefinitionId] ?: return@forEachIndexed
            fieldDefaultRepository.save(
                BlueprintFieldDefault().apply {
                    this.blueprintDefinitionId = blueprintId
                    this.fieldDefinitionId = default.fieldDefinitionId
                    this.valueType = resolved.valueType
                    this.valueJson = json.encodeToString(JsonElement.serializer(), default.value!!)
                    this.displayOrder = idx
                }
            )
        }
    }

    fun copyDefaults(
        sourceId: UUID,
        targetId: UUID,
        targetScope: BlueprintScope,
        callerUserId: UUID,
        callerOrgId: UUID?,
    )
    {
        documentDefaultRepository.findAllByBlueprintDefinitionId(sourceId).forEach { src ->
            val resolvedLibraryDocumentId = src.libraryDocumentId?.let { libId ->
                val libEntry = documentLibraryEntryService.findById(libId)
                if (libEntry != null && libEntry.scope == BlueprintScope.APP)
                {
                    documentLibraryEntryService.create(
                        DocumentLibraryEntry().apply {
                            title = libEntry.title
                            description = libEntry.description
                            generalTags = libEntry.generalTags
                            documentType = libEntry.documentType
                            fileName = libEntry.fileName
                            fileSizeBytes = libEntry.fileSizeBytes
                            storagePath = libEntry.storagePath
                            contentHash = libEntry.contentHash
                            isActive = libEntry.isActive
                            isPublished = false
                            scope = targetScope
                            organizationId = if (targetScope == BlueprintScope.ORG) callerOrgId else null
                            sourceDocumentId = libEntry.id
                            createdByAppUserId = callerUserId
                        }
                    ).id
                }
                else libId
            }
            documentDefaultRepository.save(
                BlueprintDocumentDefault().apply {
                    this.blueprintDefinitionId = targetId
                    this.title = src.title
                    this.restrictedType = src.restrictedType
                    this.restrictType = src.restrictType
                    this.required = src.required
                    this.libraryDocumentId = resolvedLibraryDocumentId
                    this.displayOrder = src.displayOrder
                }
            )
        }
        participantDefaultRepository.findAllByBlueprintDefinitionId(sourceId).forEach { src ->
            participantDefaultRepository.save(
                BlueprintParticipantDefault().apply {
                    this.blueprintDefinitionId = targetId
                    this.principalKind = src.principalKind
                    this.principalId = src.principalId
                    this.roleName = src.roleName
                    this.displayOrder = src.displayOrder
                }
            )
        }
        fieldDefaultRepository.findAllByBlueprintDefinitionId(sourceId).forEach { src ->
            fieldDefaultRepository.save(
                BlueprintFieldDefault().apply {
                    this.blueprintDefinitionId = targetId
                    this.fieldDefinitionId = src.fieldDefinitionId
                    this.valueType = src.valueType
                    this.valueJson = src.valueJson
                    this.displayOrder = src.displayOrder
                }
            )
        }
    }

    fun documentConfigs(blueprintId: UUID): List<BlueprintDocumentConfig> =
        documentDefaultRepository.findAllByBlueprintDefinitionId(blueprintId).map {
            BlueprintDocumentConfig(
                title = it.title,
                restrictedType = it.restrictedType,
                restrictType = it.restrictType,
                required = it.required,
                libraryDocumentId = it.libraryDocumentId,
            )
        }

    fun participantConfigs(blueprintId: UUID): List<BlueprintParticipantConfig> =
        participantDefaultRepository.findAllByBlueprintDefinitionId(blueprintId).map {
            BlueprintParticipantConfig(
                principalId = it.principalId,
                principalKind = it.principalKind,
                roleName = it.roleName,
            )
        }

    fun fieldDefaultConfigs(blueprintId: UUID): List<BlueprintFieldDefaultConfig> =
        fieldDefaultRepository.findAllByBlueprintDefinitionId(blueprintId).map {
            BlueprintFieldDefaultConfig(
                fieldDefinitionId = it.fieldDefinitionId,
                valueType = it.valueType,
                value = it.valueJson?.let { raw -> json.parseToJsonElement(raw) },
                displayOrder = it.displayOrder,
            )
        }

    fun participantDefaults(blueprintId: UUID): List<BlueprintParticipantDefault> =
        participantDefaultRepository.findAllByBlueprintDefinitionId(blueprintId)

    fun documentInstantiationDefaults(blueprintId: UUID): List<BlueprintDocumentInstantiationDefault> =
        documentDefaultRepository.findAllByBlueprintDefinitionId(blueprintId).map { default ->
            BlueprintDocumentInstantiationDefault(
                default,
                default.libraryDocumentId?.let(documentLibraryEntryService::findById)
            )
        }

    fun fieldDefaults(blueprintId: UUID): List<BlueprintFieldDefault> =
        fieldDefaultRepository.findAllByBlueprintDefinitionId(blueprintId)
}
