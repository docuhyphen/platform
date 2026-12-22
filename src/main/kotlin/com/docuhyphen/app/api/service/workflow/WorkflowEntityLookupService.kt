package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.WorkflowDefinitionDtoMapper
import com.docuhyphen.app.api.model.dto.WorkflowEntityRefDto
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.service.contactdetails.UserContactService
import com.docuhyphen.app.api.service.organization.PrincipalGroupLookupService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class WorkflowEntityLookupService @Inject constructor(
    private val userContactService: UserContactService,
    private val principalGroupLookupService: PrincipalGroupLookupService,
)
{
    fun entityLookup(actor: AppUser, lookupType: String, query: String?): List<WorkflowEntityRefDto>
    {
        val q = query?.trim()?.takeIf { it.isNotEmpty() } ?: return emptyList()
        return when (lookupType)
        {
            "APP_USER" ->
                userContactService.searchContacts(actor.id, q, 20)
                    .filter { it.contactAppUserId != null }
                    .map { WorkflowDefinitionDtoMapper.toEntityRefDto(it) }

            "GROUP" ->
                principalGroupLookupService.findByOwnerUser(actor.id)
                    .filter { it.name.contains(q, ignoreCase = true) }
                    .map { WorkflowDefinitionDtoMapper.toEntityRefDto(it) }

            else -> emptyList()
        }
    }
}
