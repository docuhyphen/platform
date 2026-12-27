package com.docuhyphen.app.api.service.subscription

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.api.PlatformOrganizationSubscriptionPolicyRequest
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialConversionRequest
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialEndRequest
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialExtensionRequest
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialStartRequest
import com.docuhyphen.app.api.model.api.PlatformUserFeatureEntitlementDto
import com.docuhyphen.app.api.model.api.PlatformUserFeatureEntitlementsUpdateRequest
import com.docuhyphen.app.api.model.api.PlatformUserSubscriptionPolicyRequest
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.dto.SubscriptionTrialRequestDecisionRequest
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.AuthToken
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipService
import com.docuhyphen.app.api.service.organization.OrganizationService
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.security.ForbiddenException
import io.quarkus.security.UnauthorizedException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test
import org.mockito.Mockito.mockingDetails
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.verifyNoMoreInteractions
import org.mockito.kotlin.whenever
import java.util.UUID

class PlatformSubscriptionAdminAccessTest
{
    private val actor = AppUser().apply {
        id = UUID.randomUUID()
        email = "process-member@process.test"
        isActive = true
    }
    private val userId = UUID.randomUUID().toString()
    private val organizationId = UUID.randomUUID().toString()
    private val approval = AdminApprovalContext("request-id")

    private class Fixture(signedIn: AppUser?)
    {
        val authTokenContext = AuthTokenContext().apply {
            authToken = AuthToken().apply { appUser = signedIn }
        }
        val userRoleService = mock<UserRoleService>()
        val authAuditService = mock<AuthAuditService>()
        val organizationService = mock<OrganizationService>()
        val subscriptionPolicyService = mock<SubscriptionPolicyService>()
        val membershipService = mock<OrganizationMembershipService>()
        val lifecycleValidator = mock<SubscriptionLifecycleValidator>()
        val trialRequestService = mock<SubscriptionTrialRequestService>()
        val trialDecisionService = mock<SubscriptionTrialRequestDecisionService>()
        val appUserService = mock<AppUserService>()
        val trialService = mock<SubscriptionTrialService>()
        val transitionService = mock<SubscriptionTrialTransitionService>()
        val featureEntitlementAdminService = mock<SubscriptionFeatureEntitlementAdminService>()
        val adminGuard = PlatformSubscriptionAdminGuard(authTokenContext, userRoleService, authAuditService)
        val accountGuard = PlatformSubscriptionAccountGuard(appUserService)

        val organizationPolicies = PlatformOrganizationSubscriptionPolicyService(
            adminGuard,
            organizationService,
            subscriptionPolicyService,
            authAuditService,
            membershipService,
            lifecycleValidator,
        )
        val trialRequests = PlatformSubscriptionTrialRequestService(
            adminGuard,
            trialRequestService,
            trialDecisionService,
            authAuditService,
        )
        val trials = PlatformSubscriptionTrialService(
            adminGuard,
            accountGuard,
            authAuditService,
            organizationService,
            trialService,
        )
        val transitions = PlatformSubscriptionTrialTransitionService(
            adminGuard,
            accountGuard,
            authAuditService,
            organizationService,
            transitionService,
        )
        val featureEntitlements = PlatformUserFeatureEntitlementService(
            adminGuard,
            accountGuard,
            authAuditService,
            featureEntitlementAdminService,
        )
        val userPolicies = PlatformUserSubscriptionPolicyService(
            adminGuard,
            accountGuard,
            authAuditService,
            appUserService,
            subscriptionPolicyService,
            lifecycleValidator,
        )

        fun downstream(): Array<Any> = arrayOf(
            organizationService,
            subscriptionPolicyService,
            membershipService,
            lifecycleValidator,
            trialRequestService,
            trialDecisionService,
            appUserService,
            trialService,
            transitionService,
            featureEntitlementAdminService,
        )
    }

    private data class GateCase(
        val action: String,
        val targetType: String,
        val deniedMessage: String,
        val invoke: (Fixture) -> Unit,
    )

    private val organizationPolicyMessage =
        "User does not have permission to manage organization subscription policies"
    private val trialRequestMessage = "User does not have permission to manage trial requests"
    private val trialMessage = "User does not have permission to manage subscription trials"
    private val featureEntitlementMessage =
        "User does not have permission to administer individual account feature entitlements"
    private val userPolicyMessage = "User does not have permission to manage user subscription policies"

    private val cases = listOf(
        GateCase("PLATFORM_ORG_SUBSCRIPTION_POLICY_VIEW", "PLATFORM_ORGANIZATION", organizationPolicyMessage) {
            it.organizationPolicies.getEffectivePolicy(organizationId, "request-id")
        },
        GateCase("PLATFORM_ORG_SUBSCRIPTION_POLICY_LIST", "PLATFORM_ORGANIZATION", organizationPolicyMessage) {
            it.organizationPolicies.listPolicies("all", 50, 0, null, null, "request-id")
        },
        GateCase("PLATFORM_ORG_SUBSCRIPTION_POLICY_UPSERT", "PLATFORM_ORGANIZATION", organizationPolicyMessage) {
            it.organizationPolicies.upsertPolicy(
                organizationId,
                PlatformOrganizationSubscriptionPolicyRequest(tierCode = "BUSINESS", changeReason = "Synthetic change"),
                approval,
            )
        },
        GateCase("PLATFORM_SUBSCRIPTION_TRIAL_REQUEST_LIST", "SUBSCRIPTION_TRIAL_REQUEST", trialRequestMessage) {
            it.trialRequests.list(null, 50, 0)
        },
        GateCase("PLATFORM_SUBSCRIPTION_TRIAL_REQUEST_DECIDE", "SUBSCRIPTION_TRIAL_REQUEST", trialRequestMessage) {
            it.trialRequests.decide(
                UUID.randomUUID().toString(),
                SubscriptionTrialRequestDecisionRequest(status = "APPROVED", reason = "Synthetic decision"),
                approval,
            )
        },
        GateCase("PLATFORM_USER_SUBSCRIPTION_TRIAL_START", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.trials.startUserTrial(
                userId,
                PlatformSubscriptionTrialStartRequest(planCode = "PERSONAL", reason = "Synthetic trial"),
                approval,
            )
        },
        GateCase("PLATFORM_USER_SUBSCRIPTION_TRIAL_EXTEND", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.trials.extendUserTrial(
                userId,
                PlatformSubscriptionTrialExtensionRequest("2030-01-01T00:00:00Z", "Synthetic extension"),
                approval,
            )
        },
        GateCase("PLATFORM_ORG_SUBSCRIPTION_TRIAL_START", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.trials.startOrganizationTrial(
                organizationId,
                PlatformSubscriptionTrialStartRequest(planCode = "BUSINESS", reason = "Synthetic trial"),
                approval,
            )
        },
        GateCase("PLATFORM_ORG_SUBSCRIPTION_TRIAL_EXTEND", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.trials.extendOrganizationTrial(
                organizationId,
                PlatformSubscriptionTrialExtensionRequest("2030-01-01T00:00:00Z", "Synthetic extension"),
                approval,
            )
        },
        GateCase("PLATFORM_USER_SUBSCRIPTION_TRIAL_END", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.transitions.endUserTrial(userId, PlatformSubscriptionTrialEndRequest("Synthetic end"), approval)
        },
        GateCase("PLATFORM_ORG_SUBSCRIPTION_TRIAL_END", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.transitions.endOrganizationTrial(
                organizationId,
                PlatformSubscriptionTrialEndRequest("Synthetic end"),
                approval,
            )
        },
        GateCase("PLATFORM_USER_SUBSCRIPTION_TRIAL_CONVERT", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.transitions.convertUserTrial(
                userId,
                PlatformSubscriptionTrialConversionRequest(
                    billingFrequency = "MONTHLY",
                    currentPeriodEnd = "2030-01-01T00:00:00Z",
                    reason = "Synthetic conversion",
                ),
                approval,
            )
        },
        GateCase("PLATFORM_ORG_SUBSCRIPTION_TRIAL_CONVERT", "SUBSCRIPTION_TRIAL", trialMessage) {
            it.transitions.convertOrganizationTrial(
                organizationId,
                PlatformSubscriptionTrialConversionRequest(
                    billingFrequency = "MONTHLY",
                    currentPeriodEnd = "2030-01-01T00:00:00Z",
                    seatCapacity = 5,
                    reason = "Synthetic conversion",
                ),
                approval,
            )
        },
        GateCase("PLATFORM_USER_FEATURE_ENTITLEMENTS_VIEW", "APP_USER", featureEntitlementMessage) {
            it.featureEntitlements.get(userId, "request-id")
        },
        GateCase("PLATFORM_USER_FEATURE_ENTITLEMENTS_UPDATE", "APP_USER", featureEntitlementMessage) {
            it.featureEntitlements.replace(
                userId,
                PlatformUserFeatureEntitlementsUpdateRequest(
                    entitlements = listOf(PlatformUserFeatureEntitlementDto("PROCESS_CAPABILITY", true)),
                ),
                approval,
            )
        },
        GateCase("PLATFORM_USER_SUBSCRIPTION_POLICY_LIST", "PLATFORM_USER_SUBSCRIPTION", userPolicyMessage) {
            it.userPolicies.list(null, 50, 0, "request-id")
        },
        GateCase("PLATFORM_USER_SUBSCRIPTION_POLICY_VIEW", "PLATFORM_USER_SUBSCRIPTION", userPolicyMessage) {
            it.userPolicies.get(userId, "request-id")
        },
        GateCase("PLATFORM_USER_SUBSCRIPTION_POLICY_UPDATE", "PLATFORM_USER_SUBSCRIPTION", userPolicyMessage) {
            it.userPolicies.update(
                userId,
                PlatformUserSubscriptionPolicyRequest(
                    planCode = "PERSONAL",
                    subscriptionStatus = "ACTIVE",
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

            val refusal = assertThrows(ForbiddenException::class.java, { case.invoke(fixture) }, case.action)

            assertEquals(case.deniedMessage, refusal.message, case.action)
            verify(fixture.userRoleService).isAppAdmin(actor.id)
            verify(fixture.authAuditService).emit(
                action = case.action,
                outcome = "DENIED",
                actorId = actor.id,
                reason = "Caller lacks effective App Administrator privilege",
                targetType = case.targetType,
            )
            verifyNoMoreInteractions(fixture.userRoleService, fixture.authAuditService)
            verifyNoInteractions(*fixture.downstream())
        }
    }

    @Test
    fun `an App Administrator passes the gate without a denied audit`()
    {
        cases.forEach { case ->
            val fixture = Fixture(signedIn = actor)
            whenever(fixture.userRoleService.isAppAdmin(actor.id)).thenReturn(true)

            val failure = runCatching { case.invoke(fixture) }.exceptionOrNull()

            assertFalse(failure is UnauthorizedException || failure is ForbiddenException, "${case.action}: $failure")
            verify(fixture.userRoleService).isAppAdmin(actor.id)
            val denied = mockingDetails(fixture.authAuditService).invocations
                .filter { it.method.name == "emit" && it.arguments[1] == "DENIED" }
            assertEquals(emptyList<Any>(), denied.map { it.arguments.toList() }, case.action)
        }
    }
}
