package com.docuhyphen.app.api.service.organization

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.PlatformOrganizationDtoMapper
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.dto.PlatformOrganizationFeatureEntitlementsUpdateRequest
import com.docuhyphen.app.api.model.dto.PlatformOrganizationStatusUpdateRequest
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.AuthToken
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.repository.organization.OrganizationRepository
import com.docuhyphen.app.api.repository.subscription.SubscriptionFeatureEntitlementRepository
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.subscription.SubscriptionFeatureEntitlementAdminService
import com.docuhyphen.app.api.service.subscription.SubscriptionPolicyService
import io.quarkus.security.UnauthorizedException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test
import org.mockito.Mockito.mockingDetails
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.verifyNoMoreInteractions
import org.mockito.kotlin.whenever
import java.util.UUID

class PlatformOrganizationAdminAccessTest
{
    private val actor = AppUser().apply {
        id = UUID.randomUUID()
        email = "process-member@process.test"
        isActive = true
    }
    private val organization = Organization().apply {
        id = UUID.randomUUID()
        name = "Process Owner"
        registrationNumber = "REG-PROCESS"
        isActive = true
        verificationComplete = false
    }
    private val approval = AdminApprovalContext("request-id")

    private class Fixture(signedIn: AppUser?)
    {
        val authTokenContext = AuthTokenContext().apply {
            authToken = AuthToken().apply { appUser = signedIn }
        }
        val userRoleService = mock<UserRoleService>()
        val authAuditService = mock<AuthAuditService>()
        val organizationRepository = mock<OrganizationRepository>()
        val subscriptionPolicyService = mock<SubscriptionPolicyService>()
        val entitlementRepository = mock<SubscriptionFeatureEntitlementRepository>()
        val membershipService = mock<OrganizationMembershipService>()
        val adminGuard = PlatformOrganizationAdminGuard(authTokenContext, userRoleService, authAuditService)

        val organizations = PlatformOrganizationService(
            adminGuard = adminGuard,
            organizationRepository = organizationRepository,
            subscriptionPolicyService = subscriptionPolicyService,
            featureEntitlementAdminService = SubscriptionFeatureEntitlementAdminService(
                entitlementRepository,
                authAuditService,
            ),
            organizationMembershipService = membershipService,
            mapper = PlatformOrganizationDtoMapper(),
            authAuditService = authAuditService,
        )
        val statuses = PlatformOrganizationStatusService(
            adminGuard,
            organizationRepository,
            authAuditService,
            subscriptionPolicyService,
        )

        fun downstream(): Array<Any> = arrayOf(
            organizationRepository,
            subscriptionPolicyService,
            entitlementRepository,
            membershipService,
        )
    }

    private data class GateCase(val action: String, val invoke: (Fixture) -> Unit)

    private val cases = listOf(
        GateCase("PLATFORM_ORGANIZATION_LIST") {
            it.organizations.list(null, null, null, null, null, 50, 0, "request-id")
        },
        GateCase("PLATFORM_ORGANIZATION_VIEW") {
            it.organizations.get(organization.id.toString(), "request-id")
        },
        GateCase("PLATFORM_ORG_FEATURE_ENTITLEMENTS_VIEW") {
            it.organizations.getFeatureEntitlements(organization.id.toString(), "request-id")
        },
        GateCase("PLATFORM_ORG_FEATURE_ENTITLEMENTS_UPDATE") {
            it.organizations.replaceFeatureEntitlements(
                organization.id.toString(),
                PlatformOrganizationFeatureEntitlementsUpdateRequest(
                    entitlements = emptyList(),
                    changeReason = "Synthetic change",
                ),
                approval,
            )
        },
        GateCase("PLATFORM_ORGANIZATION_STATUS_UPDATE") {
            it.statuses.update(
                organization.id.toString(),
                PlatformOrganizationStatusUpdateRequest(
                    active = true,
                    verificationComplete = true,
                    changeReason = "Synthetic change",
                ),
                approval,
            )
        },
    )

    @Test
    fun `a request without a signed in account is refused before roles, audit or any work`()
    {
        cases.forEach { case ->
            val fixture = Fixture(signedIn = null)

            val refusal = assertThrows(UnauthorizedException::class.java, { case.invoke(fixture) }, case.action)

            assertEquals("User is not authenticated", refusal.message, case.action)
            verifyNoInteractions(fixture.userRoleService, fixture.authAuditService, *fixture.downstream())
        }
    }

    @Test
    fun `a caller without App Administrator is refused with one denied audit and no work`()
    {
        cases.forEach { case ->
            val fixture = Fixture(signedIn = actor)
            whenever(fixture.userRoleService.isAppAdmin(actor.id)).thenReturn(false)

            val refusal = assertThrows(UnauthorizedException::class.java, { case.invoke(fixture) }, case.action)

            assertEquals(
                "User does not have permission to administer platform organizations",
                refusal.message,
                case.action,
            )
            verify(fixture.userRoleService).isAppAdmin(actor.id)
            verify(fixture.authAuditService).emit(
                action = case.action,
                outcome = "DENIED",
                actorId = actor.id,
                reason = "Caller lacks effective App Administrator privilege",
                targetType = "PLATFORM_ORGANIZATION",
            )
            verifyNoMoreInteractions(fixture.userRoleService, fixture.authAuditService)
            verifyNoInteractions(*fixture.downstream())
        }
    }

    @Test
    fun `an App Administrator passes the gate and is the actor of the success audit`()
    {
        cases.forEach { case ->
            val fixture = Fixture(signedIn = actor)
            whenever(fixture.userRoleService.isAppAdmin(actor.id)).thenReturn(true)
            whenever(fixture.organizationRepository.findById(organization.id)).thenReturn(organization)

            val failure = runCatching { case.invoke(fixture) }.exceptionOrNull()

            assertNull(failure, case.action)
            verify(fixture.userRoleService).isAppAdmin(actor.id)
            val audits = mockingDetails(fixture.authAuditService).invocations
                .filter { it.method.name == "emit" || it.method.name == "emitRequired" }
                .map { Triple(it.arguments[0], it.arguments[1], it.arguments[3]) }
            assertEquals(listOf(Triple(case.action, "SUCCESS", actor.id)), audits, case.action)
        }
    }
}
