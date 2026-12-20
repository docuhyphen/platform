package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.workflow.AssigneeSpec
import com.docuhyphen.app.api.service.application.AppRoleAssignmentLookupService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipLookupService
import com.docuhyphen.app.api.service.organization.PrincipalGroupMemberLookupService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import java.util.*

@ApplicationScoped
class WorkflowAssigneeResolver
{
    @Inject
    private lateinit var principalGroupMemberLookupService: PrincipalGroupMemberLookupService
    @Inject
    private lateinit var appRoleAssignmentLookupService: AppRoleAssignmentLookupService
    @Inject
    private lateinit var organizationMembershipLookupService: OrganizationMembershipLookupService

    private val json: Json = WorkflowSpecJson.instance

    fun resolveAll(specs: List<AssigneeSpec>, subjectDataJson: String?): List<PrincipalRef>
    {
        val subjectFields = parseSubjectFields(subjectDataJson)
        return specs.flatMap { resolveOne(it, subjectFields) }.distinct()
    }

    fun resolveOne(spec: AssigneeSpec, subjectFields: Map<String, String>): List<PrincipalRef> =
        when (spec)
        {
            is AssigneeSpec.Principal -> listOf(
                PrincipalRef(spec.principalKind, UUID.fromString(spec.principalId))
            )

            is AssigneeSpec.GroupRoleAssignees ->
            {
                val groupId = resolveRef(spec.groupIdRef, subjectFields)
                if (groupId == null) emptyList()
                else principalGroupMemberLookupService.findActiveMembers(groupId)
                    .filter { it.groupRole == spec.groupRole }
                    .map { PrincipalRef(it.principalKind, it.principalId) }
            }

            is AssigneeSpec.AppRoleAssignees ->
                appRoleAssignmentLookupService.findAll()
                    .filter { it.isActive && it.roleName == spec.roleName }
                    .map { PrincipalRef(PrincipalKind.USER, it.appUserId) }

            is AssigneeSpec.OrganizationRoleAssignees ->
                resolveRef(spec.organizationIdRef, subjectFields)?.let { organizationId ->
                    organizationMembershipLookupService.findActiveMembersOfOrg(organizationId)
                        .filter { spec.roleName in it.roles }
                        .map { PrincipalRef(PrincipalKind.USER, it.appUserId) }
                }.orEmpty()
        }

    private fun resolveRef(ref: String, subjectFields: Map<String, String>): UUID?
    {
        val raw = if (ref.startsWith("\$subject."))
            subjectFields[ref.removePrefix("\$subject.")]
        else ref
        return runCatching { raw?.let(UUID::fromString) }.getOrNull()
    }

    private fun parseSubjectFields(subjectDataJson: String?): Map<String, String>
    {
        if (subjectDataJson.isNullOrBlank()) return emptyMap()
        return runCatching {
            (json.parseToJsonElement(subjectDataJson) as? JsonObject)
                ?.mapNotNull { (k, v) -> (v as? JsonPrimitive)?.content?.let { k to it } }
                ?.toMap()
                ?: emptyMap()
        }.getOrDefault(emptyMap())
    }
}

