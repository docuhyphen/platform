package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.interceptor.EnforceAdminAction
import com.docuhyphen.app.api.model.WorkflowDefinitionDtoMapper
import com.docuhyphen.app.api.model.audit.AuditEventDraft
import com.docuhyphen.app.api.model.audit.AuditOwnerScope
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.dto.*
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.workflow.*
import com.docuhyphen.app.api.repository.workflow.WorkflowDefinitionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowTriggerEventRepository
import com.docuhyphen.app.api.service.audit.AuditCaptureFailedException
import com.docuhyphen.app.api.service.audit.AuditDraftInvalidException
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.audit.catalog.AuditActorKind
import com.docuhyphen.app.api.service.audit.catalog.AuditEventType
import com.docuhyphen.app.api.service.audit.catalog.AuditOutcome
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.exchange.ExchangeLookupService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import kotlinx.serialization.builtins.ListSerializer
import kotlinx.serialization.builtins.serializer
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class WorkflowDefinitionService @Inject constructor(
    private val definitionRepository: WorkflowDefinitionRepository,
    private val instanceRepository: WorkflowInstanceRepository,
    private val triggerEventRepository: WorkflowTriggerEventRepository,
    private val exchangeLookupService: ExchangeLookupService,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val userRoleService: UserRoleService,
    private val applicabilityEvaluator: WorkflowApplicabilityEvaluator,
    private val workflowSpecValidator: WorkflowSpecValidator,
    private val auditRecorder: AuditRecorder,
    private val subscriptionGuard: WorkflowSubscriptionGuard,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowDefinitionService::class.java)
    private val json = WorkflowSpecJson.instance

    fun listDefinitions(
        scope: String?,
        tag: String?,
        triggerEvent: String?,
        isTemplate: Boolean?,
    ): List<WorkflowDefinitionListItemDto>
    {
        val principal = currentPrincipal()
        val context = currentContext()
        val activeOrgId = context.activeOrgId
        val isOrgAdmin = activeOrgId != null && userRoleService.isOrgAdminIn(principal.id, activeOrgId)
        val isAppAdmin = userRoleService.isAppAdmin(principal.id)

        return definitionRepository.findAllAccessibleForCaller(
            principal.id,
            activeOrgId,
            isOrgAdmin,
            isAppAdmin,
        )
            .asSequence()
            .filter { scope == null || it.scope.name == scope.uppercase() }
            .filter { tag == null || decodeTags(it.generalTags).contains(tag) }
            .filter { triggerEvent == null || it.triggerEvent == triggerEvent }
            .filter { isTemplate == null || it.isTemplate == isTemplate }
            .map(WorkflowDefinitionDtoMapper::toListItemDto)
            .toList()
    }

    fun getDefinition(id: UUID): WorkflowDefinitionDto
    {
        val principal = currentPrincipal()
        val context = currentContext()
        val def = definitionRepository.findById(id)
            ?: throw IllegalArgumentException("Workflow definition not found: $id")
        checkReadAccess(def, principal, context)
        return WorkflowDefinitionDtoMapper.toDto(def)
    }

    @Transactional
    fun createDefinition(request: CreateWorkflowDefinitionRequest): WorkflowDefinitionDto
    {
        val principal = currentPrincipal()
        val context = currentContext()
        val activeOrgId = context.activeOrgId
        val isOrgAdmin = activeOrgId != null && userRoleService.isOrgAdminIn(principal.id, activeOrgId)
        val isAppAdmin = userRoleService.isAppAdmin(principal.id)

        val resolvedScope = resolveScope(request.scope, activeOrgId, isOrgAdmin, isAppAdmin)
        subscriptionGuard.requireDefinitionMutation(
            resolvedScope,
            if (resolvedScope == WorkflowScope.ORG) activeOrgId else null,
            principal.id,
        )
        validateStepsJson(
            request.stepsJson,
            request.triggerEvent,
            WorkflowDefinitionScope(
                scope = resolvedScope,
                organizationId = if (resolvedScope == WorkflowScope.ORG) activeOrgId else null,
                createdByAppUserId = principal.id,
            ),
        )
        val def = WorkflowDefinition().apply {
            name = request.name.trim()
            summary = request.summary?.trim()
            triggerEvent = request.triggerEvent.trim()
            stepsJson = request.stepsJson
            generalTags = encodeTags(request.generalTags)
            isActive = request.isActive
            scope = resolvedScope
            organizationId = if (resolvedScope == WorkflowScope.ORG) activeOrgId else null
            isTemplate = resolvedScope == WorkflowScope.APP && isAppAdmin && request.isTemplate
            createdByAppUserId = principal.id
        }
        val saved = definitionRepository.save(def)
        recordDefinitionEvent(
            AuditEventType.WORKFLOW_DEFINITION_CREATE,
            saved.id,
            saved.name,
            principal.id,
            activeOrgId
        )
        return WorkflowDefinitionDtoMapper.toDto(saved)
    }

    @Transactional
    fun updateDefinition(id: UUID, request: UpdateWorkflowDefinitionRequest): WorkflowDefinitionDto
    {
        val principal = currentPrincipal()
        val context = currentContext()
        val def = definitionRepository.findById(id)
            ?: throw IllegalArgumentException("Workflow definition not found: $id")
        checkWriteAccess(def, principal, context)
        subscriptionGuard.requireDefinitionMutation(def.scope, def.organizationId, def.createdByAppUserId)

        val running = findBlockingInstances(id)
        if (running.isNotEmpty())
        {
            throw IllegalStateException(buildBlockingMessage(running, "update"))
        }

        request.name?.trim()?.let { if (it.isNotBlank()) def.name = it }
        request.summary?.let { def.summary = it.trim().ifBlank { null } }
        request.stepsJson?.let {
            validateStepsJson(
                it,
                def.triggerEvent,
                WorkflowDefinitionScope(
                    scope = def.scope,
                    organizationId = def.organizationId,
                    createdByAppUserId = def.createdByAppUserId,
                ),
            )
            def.stepsJson = it
        }
        request.generalTags?.let { def.generalTags = encodeTags(it) }
        request.isActive?.let { def.isActive = it }

        val updated = definitionRepository.update(def)
        recordDefinitionEvent(
            AuditEventType.WORKFLOW_DEFINITION_UPDATE,
            updated.id,
            updated.name,
            principal.id,
            def.organizationId
        )
        return WorkflowDefinitionDtoMapper.toDto(updated)
    }

    @Transactional
    fun patchPublished(id: UUID, isPublished: Boolean): WorkflowDefinitionDto
    {
        val principal = currentPrincipal()
        val context = currentContext()
        val def = definitionRepository.findById(id)
            ?: throw IllegalArgumentException("Workflow definition not found: $id")
        checkWriteAccess(def, principal, context)
        subscriptionGuard.requireDefinitionMutation(def.scope, def.organizationId, def.createdByAppUserId)
        def.isPublished = isPublished
        val updated = definitionRepository.update(def)
        if (isPublished)
        {
            recordDefinitionEvent(
                AuditEventType.WORKFLOW_DEFINITION_PUBLISH,
                updated.id,
                updated.name,
                principal.id,
                def.organizationId
            )
        }
        return WorkflowDefinitionDtoMapper.toDto(updated)
    }

    @Transactional
    fun patchStatus(id: UUID, isActive: Boolean): WorkflowDefinitionDto
    {
        val principal = currentPrincipal()
        val context = currentContext()
        val def = definitionRepository.findById(id)
            ?: throw IllegalArgumentException("Workflow definition not found: $id")
        checkWriteAccess(def, principal, context)
        subscriptionGuard.requireDefinitionMutation(def.scope, def.organizationId, def.createdByAppUserId)
        def.isActive = isActive
        return WorkflowDefinitionDtoMapper.toDto(definitionRepository.update(def))
    }

    @EnforceAdminAction("ORG_WORKFLOW_DEFINITION_DELETE")
    @Transactional
    fun deleteDefinition(id: UUID, context: AdminApprovalContext)
    {
        val principal = currentPrincipal()
        val authContext = currentContext()
        val def = definitionRepository.findById(id)
            ?: throw IllegalArgumentException("Workflow definition not found: $id")
        checkWriteAccess(def, principal, authContext)
        subscriptionGuard.requireDefinitionMutation(def.scope, def.organizationId, def.createdByAppUserId)

        val running = findBlockingInstances(id)
        if (running.isNotEmpty())
        {
            throw IllegalStateException(buildBlockingMessage(running, "delete"))
        }

        def.isDeleted = true
        def.isActive = false
        definitionRepository.update(def)
        recordDefinitionEvent(
            AuditEventType.WORKFLOW_DEFINITION_DELETE,
            def.id,
            def.name,
            principal.id,
            def.organizationId
        )
        logger.info("Workflow definition {} soft-deleted", id)
    }

    @Transactional
    fun cloneDefinition(id: UUID, newName: String?): WorkflowDefinitionDto
    {
        val principal = currentPrincipal()
        val context = currentContext()
        val activeOrgId = context.activeOrgId

        val source = definitionRepository.findById(id)
            ?: throw IllegalArgumentException("Workflow definition not found: $id")

        val canClone = (source.scope == WorkflowScope.APP &&
                (source.isTemplate || userRoleService.isAppAdmin(principal.id)))
                || (source.scope == WorkflowScope.PERSONAL && source.createdByAppUserId == principal.id)
                || (source.scope == WorkflowScope.ORG &&
                authorizationService.authorize(
                    principal, Action.WORKFLOW_CLONE, ResourceRef.workflowDefinition(source.id), context,
                ) is Decision.Allow)
        if (!canClone)
        {
            throw ForbiddenException("Cannot clone a definition that belongs to another user or organization")
        }
        subscriptionGuard.requireDefinitionMutation(WorkflowScope.PERSONAL, null, principal.id)

        val scrubbedStepsJson = scrubPrincipalUuids(source.stepsJson)
        validateStepsJson(scrubbedStepsJson, source.triggerEvent, null)
        val baseName = newName?.trim()?.ifBlank { null } ?: "${source.name} (copy)"
        val clone = WorkflowDefinition().apply {
            name = uniqueCloneName(baseName, principal.id)
            summary = source.summary
            triggerEvent = source.triggerEvent
            stepsJson = scrubbedStepsJson
            generalTags = source.generalTags
            isActive = false
            scope = WorkflowScope.PERSONAL
            organizationId = null
            isTemplate = false
            sourceTemplateId = source.id
            createdByAppUserId = principal.id
        }
        return WorkflowDefinitionDtoMapper.toDto(definitionRepository.save(clone))
    }

    fun listTriggers(): List<WorkflowTriggerEventResponseDto> =
        triggerEventRepository.findAll().map(WorkflowDefinitionDtoMapper::toTriggerDto)

    private fun checkReadAccess(def: WorkflowDefinition, principal: PrincipalRef, context: AuthorizationContext)
    {
        when (def.scope)
        {
            WorkflowScope.PERSONAL ->
            {
                if (def.createdByAppUserId == principal.id) return
                throw ForbiddenException("Access denied to workflow definition ${def.id}")
            }

            WorkflowScope.ORG ->
            {
                val decision = authorizationService.authorize(
                    principal, Action.WORKFLOW_VIEW, ResourceRef.workflowDefinition(def.id), context,
                )
                if (decision is Decision.Deny)
                    throw ForbiddenException("Access denied to workflow definition ${def.id}")
                val isOrgAdmin = context.activeOrgId?.let { userRoleService.isOrgAdminIn(principal.id, it) } ?: false
                if (!isOrgAdmin && !def.isPublished)
                    throw ForbiddenException("Access denied to workflow definition ${def.id}")
            }

            WorkflowScope.APP ->
            {
                if (def.isTemplate || userRoleService.isAppAdmin(principal.id)) return
                throw ForbiddenException("Access denied to workflow definition ${def.id}")
            }
        }
    }

    private fun checkWriteAccess(def: WorkflowDefinition, principal: PrincipalRef, context: AuthorizationContext)
    {
        when (def.scope)
        {
            WorkflowScope.PERSONAL ->
            {
                if (def.createdByAppUserId == principal.id) return
                throw ForbiddenException("Access denied to workflow definition ${def.id}")
            }

            WorkflowScope.ORG ->
            {
                val decision = authorizationService.authorize(
                    principal, Action.WORKFLOW_EDIT, ResourceRef.workflowDefinition(def.id), context,
                )
                if (decision is Decision.Deny)
                    throw ForbiddenException("Access denied to workflow definition ${def.id}")
            }

            WorkflowScope.APP ->
                if (!userRoleService.isAppAdmin(principal.id))
                    throw ForbiddenException("App admin role required to modify APP-scoped workflows")
        }
    }

    private fun resolveScope(
        requestedScope: String?,
        activeOrgId: UUID?,
        isOrgAdmin: Boolean,
        isAppAdmin: Boolean,
    ): WorkflowScope
    {
        if (requestedScope != null)
        {
            val parsed = runCatching { WorkflowScope.valueOf(requestedScope.uppercase()) }
                .getOrElse { throw IllegalArgumentException("Invalid scope: $requestedScope") }
            if (parsed == WorkflowScope.APP && !isAppAdmin)
                throw ForbiddenException("App admin role required to create APP-scoped workflows")
            if (parsed == WorkflowScope.ORG && !isOrgAdmin)
                throw ForbiddenException("Org admin role required to create ORG-scoped workflows")
            return parsed
        }
        return when
        {
            isOrgAdmin && activeOrgId != null -> WorkflowScope.ORG
            isAppAdmin -> WorkflowScope.APP
            else -> WorkflowScope.PERSONAL
        }
    }

    private fun uniqueCloneName(base: String, creatorId: UUID): String
    {
        if (definitionRepository.findByNameVersionAndCreator(base, 1, creatorId) == null) return base
        var suffix = 2
        while (true)
        {
            val candidate = "$base $suffix"
            if (definitionRepository.findByNameVersionAndCreator(candidate, 1, creatorId) == null) return candidate
            suffix++
        }
    }

    private val roleReplacement = AssigneeSpec.OrganizationRoleAssignees(
        roleName = OrganizationRoleName.ORG_ADMIN,
        organizationIdRef = "\$subject.orgId",
    )

    private fun scrubAssignee(assignee: AssigneeSpec): AssigneeSpec =
        if (assignee is AssigneeSpec.Principal) roleReplacement else assignee

    private fun scrubPrincipalUuids(stepsJson: String): String
    {
        return runCatching {
            val spec = WorkflowSpecJson.decode(stepsJson)
            val scrubbed = spec.copy(
                steps = spec.steps.map { step ->
                    step.copy(
                        assignees = step.assignees.map(::scrubAssignee),
                        escalation = step.escalation?.let { esc ->
                            esc.copy(escalateTo = esc.escalateTo.map(::scrubAssignee))
                        },
                        addons = step.addons.map { addon ->
                            when (addon)
                            {
                                is StepAddonSpec.ReminderBeforeDue ->
                                    addon.copy(recipientRef = scrubAssignee(addon.recipientRef))

                                is StepAddonSpec.ReminderIfNoDecision ->
                                    addon.copy(recipientRef = scrubAssignee(addon.recipientRef))
                            }
                        },
                    )
                },
            )
            WorkflowSpecJson.encode(scrubbed)
        }.getOrElse { ex ->
            logger.warn("Failed to scrub stepsJson during clone; using original. Error: {}", ex.message)
            stepsJson
        }
    }

    private fun currentPrincipal(): PrincipalRef =
        authorizationContextFactory.currentPrincipal()
            ?: throw ForbiddenException("Not authenticated")

    private fun currentContext(): AuthorizationContext =
        authorizationContextFactory.currentContext()

    private fun recordDefinitionEvent(
        eventType: AuditEventType,
        definitionId: UUID,
        definitionName: String?,
        actorId: UUID,
        organizationId: UUID?,
    )
    {
        try
        {
            auditRecorder.record(
                AuditEventDraft(
                    eventTypeKey = eventType.key,
                    outcome = AuditOutcome.SUCCESS,
                    actorId = actorId,
                    actorKind = AuditActorKind.HUMAN,
                    targetType = ResourceType.WORKFLOW_DEFINITION.name,
                    targetId = definitionId.toString(),
                    targetLabel = definitionName,
                    owner = organizationId?.let(AuditOwnerScope::Organization) ?: AuditOwnerScope.Platform,
                )
            )
        }
        catch (e: AuditDraftInvalidException)
        {
            logger.warn("WorkflowDefinitionService: AuditRecorder rejected {} draft: {}", eventType.key, e.message)
        }
        catch (e: AuditCaptureFailedException)
        {
            logger.error(
                "WorkflowDefinitionService: AuditRecorder capture failed for {}: {}",
                eventType.key,
                e.message,
                e
            )
        }
    }

    private fun decodeTags(tagsJson: String): List<String> =
        runCatching {
            json.decodeFromString(ListSerializer(String.serializer()), tagsJson)
        }.getOrDefault(emptyList())

    private fun encodeTags(tags: List<String>): String =
        json.encodeToString(ListSerializer(String.serializer()), tags)

    private fun findBlockingInstances(definitionId: UUID): List<WorkflowInstance> =
        instanceRepository.findActiveForDefinition(definitionId)
            .filterNot(::isDeletedExchangeInstance)

    private fun isDeletedExchangeInstance(instance: WorkflowInstance): Boolean
    {
        if (instance.subjectResourceType != ResourceType.EXCHANGE.name)
        {
            return false
        }

        val exchangeId = instance.subjectResourceId ?: return false
        val exchange = exchangeLookupService.findExchange(exchangeId)
        return exchange?.isDeleted == true
    }

    private fun buildBlockingMessage(running: List<WorkflowInstance>, action: String): String
    {
        val exchangeNames = running
            .mapNotNull(::resolveExchangeName)
            .distinct()
            .sorted()
        val subjectLabel = if (exchangeNames.isNotEmpty())
        {
            val preview = exchangeNames.take(5)
            val suffix = if (exchangeNames.size > preview.size)
            {
                " and ${exchangeNames.size - preview.size} more"
            }
            else
            {
                ""
            }
            "These Exchanges are still using it: ${preview.joinToString(", ")}$suffix."
        }
        else
        {
            "It still has ${running.size} in-progress workflow run(s)."
        }

        return "This workflow cannot be $action right now. $subjectLabel Finish or cancel those workflow runs, then try again."
    }

    private fun resolveExchangeName(instance: WorkflowInstance): String? =
        instance.subjectResourceId
            ?.takeIf { instance.subjectResourceType == ResourceType.EXCHANGE.name }
            ?.let { exchangeLookupService.findExchange(it) }
            ?.takeIf { !it.isDeleted }
            ?.name
            ?.trim()
            ?.ifBlank { null }

    private fun validateStepsJson(
        stepsJson: String,
        triggerEvent: String,
        definitionScope: WorkflowDefinitionScope?,
    )
    {
        val spec = runCatching { WorkflowSpecJson.decode(stepsJson) }
            .getOrElse { throw IllegalArgumentException("Invalid stepsJson: ${it.message}") }
        applicabilityEvaluator.validate(spec.applicability, triggerSubjectOf(triggerEvent))
        workflowSpecValidator.validate(spec, triggerEvent, definitionScope)
    }

    private fun triggerSubjectOf(triggerEvent: String): WorkflowTriggerSubject?
    {
        val registered = triggerEventRepository.findByEventName(triggerEvent) ?: return null
        return WorkflowTriggerSubject(
            subjectResourceType = registered.subjectResourceType,
            subjectFieldNames = SubjectFieldEntry.parseList(registered.subjectFieldsJson).map { it.name }.toSet(),
        )
    }
}
