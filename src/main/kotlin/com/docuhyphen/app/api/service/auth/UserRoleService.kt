package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.model.entity.AppRoleName
import com.docuhyphen.app.api.model.entity.OrganizationRoleName
import com.docuhyphen.app.api.service.application.AppRoleAssignmentLookupService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipLookupService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class UserRoleService @Inject constructor(
    private val organizationMembershipLookupService: OrganizationMembershipLookupService,
    private val appRoleAssignmentLookupService: AppRoleAssignmentLookupService,
)
{
    fun isAppAdmin(appUserId: UUID): Boolean =
        AppRoleName.APP_ADMIN in appRoles(appUserId)

    fun activeAppAdminIds(): Set<UUID> =
        appRoleAssignmentLookupService.findActiveAppAdmins().map { it.appUserId }.toSet()

    fun firstActiveAppAdminId(): UUID? =
        appRoleAssignmentLookupService.findFirstActiveAppAdmin()?.appUserId

    fun appRoles(appUserId: UUID): Set<AppRoleName> =
        appRoleAssignmentLookupService.findActiveForUser(appUserId).map { it.roleName }.toSet()

    fun primaryOrgRoles(appUserId: UUID): Set<OrganizationRoleName>
    {
        val membership = organizationMembershipLookupService.findPrimaryForUser(appUserId)
            ?: organizationMembershipLookupService.findActiveByUser(appUserId).firstOrNull()
        return membership?.roles?.toSet().orEmpty()
    }

    fun orgRolesIn(appUserId: UUID, organizationId: UUID): Set<OrganizationRoleName> =
        organizationMembershipLookupService.findActiveByUserAndOrg(appUserId, organizationId)?.roles?.toSet().orEmpty()

    fun isOrgAdmin(appUserId: UUID): Boolean = primaryOrgRoles(appUserId).hasAdminRole()

    fun isOrgAdminIn(appUserId: UUID, organizationId: UUID): Boolean =
        orgRolesIn(appUserId, organizationId).hasAdminRole()

    fun isOrgMember(appUserId: UUID): Boolean =
        organizationMembershipLookupService.findActiveByUser(appUserId).isNotEmpty()

    private fun Set<OrganizationRoleName>.hasAdminRole(): Boolean =
        OrganizationRoleName.ORG_ADMIN in this || OrganizationRoleName.ORG_OWNER in this
}
