package com.docuhyphen.app.api.resource.organization

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.PlatformOrganizationDtoMapper
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.repository.application.AppRoleAssignmentRepository
import com.docuhyphen.app.api.repository.organization.OrganizationMembershipRepository
import com.docuhyphen.app.api.repository.organization.OrganizationRepository
import com.docuhyphen.app.api.repository.subscription.SubscriptionFeatureEntitlementRepository
import com.docuhyphen.app.api.resource.organization.model.PlatformOrganizationHarness
import com.docuhyphen.app.api.resource.organization.model.PrincipalCase
import com.docuhyphen.app.api.service.application.AppRoleAssignmentLookupService
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipLookupService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipService
import com.docuhyphen.app.api.service.organization.PlatformOrganizationAdminGuard
import com.docuhyphen.app.api.service.organization.PlatformOrganizationService
import com.docuhyphen.app.api.service.organization.PlatformOrganizationStatusService
import com.docuhyphen.app.api.service.subscription.SubscriptionFeatureEntitlementAdminService
import com.docuhyphen.app.api.service.subscription.SubscriptionPolicyService
import jakarta.ws.rs.core.Response
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.params.ParameterizedTest
import org.junit.jupiter.params.provider.MethodSource
import org.mockito.kotlin.*
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import java.util.stream.Stream

class PlatformOrganizationAuthorizationMatrixTest
{
    @Test
    fun `effective APP_ADMIN can call the platform organization API without an active organization`()
    {
        val harness = harness(
            PrincipalCase(
                label = "effective APP_ADMIN",
                appRoles = setOf(AppRoleName.APP_ADMIN),
            ),
        )

        val response = harness.resource.list(
            query = null,
            status = null,
            tierCode = null,
            sort = null,
            direction = null,
            limit = 50,
            offset = 0,
            requestId = "request-1",
        )

        assertEquals(Response.Status.OK.statusCode, response.status)
        verify(harness.organizationRepository).findForPlatformAdministration(
            null,
            null,
            null,
            "name",
            "asc",
            50,
            0,
        )
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("deniedPrincipals")
    fun `non-admin and ineffective assignments cannot call the platform organization API`(
        principalCase: PrincipalCase,
    )
    {
        val harness = harness(principalCase)

        val response = harness.resource.list(
            query = null,
            status = null,
            tierCode = null,
            sort = null,
            direction = null,
            limit = 50,
            offset = 0,
            requestId = "request-1",
        )

        assertEquals(Response.Status.FORBIDDEN.statusCode, response.status)
        verify(harness.organizationRepository, never()).findForPlatformAdministration(
            any(),
            any(),
            any(),
            any(),
            any(),
            any(),
            any(),
        )
    }

    private fun harness(principalCase: PrincipalCase): PlatformOrganizationHarness
    {
        val actor = AppUser().apply {
            id = UUID.randomUUID()
            email = "actor@example.com"
            isActive = principalCase.userActive
            deprovisionedAt = if (principalCase.userDeprovisioned)
            {
                Timestamp.from(Instant.parse("2026-07-28T12:00:00Z"))
            }
            else
            {
                null
            }
        }
        val appRoleRepository = mock<AppRoleAssignmentRepository>()
        val effectiveAssignments = if (principalCase.assignmentEffective)
        {
            principalCase.appRoles.map { role ->
                AppRoleAssignment().apply {
                    appUserId = actor.id
                    roleName = role
                }
            }
        }
        else
        {
            emptyList()
        }
        whenever(appRoleRepository.findActiveForUser(actor.id)).thenReturn(effectiveAssignments)

        val membershipRepository = mock<OrganizationMembershipRepository>()
        if (principalCase.organizationRoles.isNotEmpty())
        {
            val membership = OrganizationMembership().apply {
                appUserId = actor.id
                organizationId = UUID.randomUUID()
                status = OrganizationMembershipStatus.ACTIVE
                roles = principalCase.organizationRoles.toMutableSet()
            }
            whenever(membershipRepository.findPrimaryForUser(actor.id)).thenReturn(membership)
            whenever(membershipRepository.findActiveByUser(actor.id)).thenReturn(listOf(membership))
        }

        val organizationRepository = mock<OrganizationRepository>()
        whenever(
            organizationRepository.findForPlatformAdministration(
                null,
                null,
                null,
                "name",
                "asc",
                50,
                0,
            ),
        ).thenReturn(emptyList())
        whenever(
            organizationRepository.countForPlatformAdministration(null, null, null),
        ).thenReturn(0)

        val userRoleService = UserRoleService(
            OrganizationMembershipLookupService(membershipRepository),
            AppRoleAssignmentLookupService(appRoleRepository)
        )
        val authTokenContext = AuthTokenContext().apply {
            authToken = AuthToken().apply { appUser = actor }
        }
        val authAuditService = mock<AuthAuditService>()
        val service = PlatformOrganizationService(
            adminGuard = PlatformOrganizationAdminGuard(authTokenContext, userRoleService, authAuditService),
            organizationRepository = organizationRepository,
            subscriptionPolicyService = mock<SubscriptionPolicyService>(),
            featureEntitlementAdminService = SubscriptionFeatureEntitlementAdminService(
                mock<SubscriptionFeatureEntitlementRepository>(),
                authAuditService,
            ),
            organizationMembershipService = mock<OrganizationMembershipService>(),
            mapper = PlatformOrganizationDtoMapper(),
            authAuditService = authAuditService,
        )

        return PlatformOrganizationHarness(
            resource = PlatformOrganizationResource(
                service,
                mock<PlatformOrganizationStatusService>(),
            ),
            organizationRepository = organizationRepository,
        )
    }

    companion object
    {
        @JvmStatic
        fun deniedPrincipals(): Stream<PrincipalCase> = Stream.of(
            PrincipalCase(
                label = "APP_AUDITOR",
                appRoles = setOf(AppRoleName.APP_AUDITOR),
            ),
            PrincipalCase(
                label = "ORG_OWNER",
                organizationRoles = setOf(OrganizationRoleName.ORG_OWNER),
            ),
            PrincipalCase(
                label = "ORG_ADMIN",
                organizationRoles = setOf(OrganizationRoleName.ORG_ADMIN),
            ),
            PrincipalCase(
                label = "ordinary organization member",
                organizationRoles = setOf(OrganizationRoleName.ORG_MEMBER),
            ),
            PrincipalCase(
                label = "revoked APP_ADMIN assignment",
                appRoles = setOf(AppRoleName.APP_ADMIN),
                assignmentEffective = false,
            ),
            PrincipalCase(
                label = "expired APP_ADMIN assignment",
                appRoles = setOf(AppRoleName.APP_ADMIN),
                assignmentEffective = false,
            ),
            PrincipalCase(
                label = "inactive APP_ADMIN user",
                appRoles = setOf(AppRoleName.APP_ADMIN),
                assignmentEffective = false,
                userActive = false,
            ),
            PrincipalCase(
                label = "deprovisioned APP_ADMIN user",
                appRoles = setOf(AppRoleName.APP_ADMIN),
                assignmentEffective = false,
                userDeprovisioned = true,
            ),
        )
    }
}
