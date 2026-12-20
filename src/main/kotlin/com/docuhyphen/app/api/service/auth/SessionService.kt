package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.CurrentSessionDtoMapper
import com.docuhyphen.app.api.model.auth.CurrentSessionRoles
import com.docuhyphen.app.api.model.dto.CurrentSessionDto
import com.docuhyphen.app.api.service.auth.authz.Capability
import com.docuhyphen.app.api.service.auth.authz.RoleCapabilities
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipLookupService
import com.docuhyphen.app.api.service.subscription.SessionSubscriptionService
import io.quarkus.security.UnauthorizedException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.time.Instant

@ApplicationScoped
class SessionService @Inject constructor(
    private val authTokenContext: AuthTokenContext,
    private val userRoleService: UserRoleService,
    private val authSessionPolicyService: AuthSessionPolicyService,
    private val organizationMembershipLookupService: OrganizationMembershipLookupService,
    private val organizationLookupService: OrganizationLookupService,
    private val sessionSubscriptionService: SessionSubscriptionService,
    private val userSessionService: UserSessionService,
)
{
    fun currentSession(): CurrentSessionDto
    {
        val user = authTokenContext.authToken.appUser
            ?: throw UnauthorizedException("Not authenticated")

        val appRoles = userRoleService.appRoles(user.id!!)
        val activeOrgId = authTokenContext.activeOrganizationId
        val orgRoles = if (activeOrgId != null)
        {
            userRoleService.orgRolesIn(user.id, activeOrgId)
        }
        else
        {
            emptySet()
        }

        val capabilities = mutableSetOf<Capability>()
        appRoles.forEach { capabilities += RoleCapabilities.forAppRole(it) }
        orgRoles.forEach { capabilities += RoleCapabilities.forOrganizationRole(it) }

        val availableOrganizations = organizationMembershipLookupService.findActiveByUser(user.id).map { m ->
            CurrentSessionDtoMapper.toOrganizationOptionDto(m, organizationLookupService.findById(m.organizationId))
        }

        val policy = authSessionPolicyService.resolveForAppUser(user)
        val userSession = authTokenContext.userSessionId?.let(userSessionService::findSession)

        return CurrentSessionDtoMapper.toDto(
            user = user,
            roles = CurrentSessionRoles(appRoles, activeOrgId, orgRoles, capabilities),
            availableOrganizations = availableOrganizations,
            policy = policy,
            userSession = userSession,
            subscription = sessionSubscriptionService.describe(user.id, activeOrgId),
            now = Instant.now(),
        )
    }
}
