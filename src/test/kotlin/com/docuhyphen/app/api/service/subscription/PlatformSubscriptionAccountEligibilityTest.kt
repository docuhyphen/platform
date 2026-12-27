package com.docuhyphen.app.api.service.subscription

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialConversionRequest
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialEndRequest
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialExtensionRequest
import com.docuhyphen.app.api.model.api.PlatformSubscriptionTrialStartRequest
import com.docuhyphen.app.api.model.api.PlatformUserFeatureEntitlementDto
import com.docuhyphen.app.api.model.api.PlatformUserFeatureEntitlementsUpdateRequest
import com.docuhyphen.app.api.model.api.PlatformUserSubscriptionPolicyRequest
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Application
import com.docuhyphen.app.api.model.entity.AuthToken
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.organization.OrganizationService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.verifyNoMoreInteractions
import org.mockito.kotlin.whenever
import java.util.UUID

class PlatformSubscriptionAccountEligibilityTest
{
    private val actor = AppUser().apply {
        id = UUID.randomUUID()
        email = "platform-admin@process.test"
        isActive = true
    }
    private val approval = AdminApprovalContext("request-id")

    private class Fixture(actor: AppUser)
    {
        val authTokenContext = AuthTokenContext().apply {
            authToken = AuthToken().apply { appUser = actor }
        }
        val userRoleService = mock<UserRoleService>()
        val authAuditService = mock<AuthAuditService>()
        val appUserService = mock<AppUserService>()
        val organizationService = mock<OrganizationService>()
        val subscriptionPolicyService = mock<SubscriptionPolicyService>()
        val lifecycleValidator = mock<SubscriptionLifecycleValidator>()
        val trialService = mock<SubscriptionTrialService>()
        val transitionService = mock<SubscriptionTrialTransitionService>()
        val featureEntitlementAdminService = mock<SubscriptionFeatureEntitlementAdminService>()
        val adminGuard = PlatformSubscriptionAdminGuard(authTokenContext, userRoleService, authAuditService)
        val accountGuard = PlatformSubscriptionAccountGuard(appUserService)

        val userPolicies = PlatformUserSubscriptionPolicyService(
            adminGuard,
            accountGuard,
            authAuditService,
            appUserService,
            subscriptionPolicyService,
            lifecycleValidator,
        )
        val featureEntitlements = PlatformUserFeatureEntitlementService(
            adminGuard,
            accountGuard,
            authAuditService,
            featureEntitlementAdminService,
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

        init
        {
            whenever(userRoleService.isAppAdmin(actor.id)).thenReturn(true)
        }

        fun downstream(): Array<Any> = arrayOf(
            authAuditService,
            organizationService,
            subscriptionPolicyService,
            lifecycleValidator,
            trialService,
            transitionService,
            featureEntitlementAdminService,
        )
    }

    private data class AccountCase(
        val label: String,
        val ineligibleMessage: String,
        val nextStepMessage: String?,
        val invoke: (Fixture, String) -> Unit,
    )

    private val subscriptionsMessage = "Only registered individual accounts can hold user subscriptions"
    private val featureEntitlementsMessage = "Only registered individual accounts can hold feature entitlements"
    private val trialsMessage = "Only registered individual accounts can receive user trials"

    private val cases = listOf(
        AccountCase("user policy view", subscriptionsMessage, null) { fixture, id ->
            fixture.userPolicies.get(id, "request-id")
        },
        AccountCase("user policy update", subscriptionsMessage, "Unknown subscription plan code: UNKNOWN_PLAN") { fixture, id ->
            fixture.userPolicies.update(
                id,
                PlatformUserSubscriptionPolicyRequest(
                    planCode = "UNKNOWN_PLAN",
                    subscriptionStatus = "ACTIVE",
                    changeReason = "Synthetic change",
                ),
                approval,
            )
        },
        AccountCase("feature entitlement view", featureEntitlementsMessage, null) { fixture, id ->
            fixture.featureEntitlements.get(id, "request-id")
        },
        AccountCase("feature entitlement replace", featureEntitlementsMessage, null) { fixture, id ->
            fixture.featureEntitlements.replace(
                id,
                PlatformUserFeatureEntitlementsUpdateRequest(
                    entitlements = listOf(PlatformUserFeatureEntitlementDto("PROCESS_CAPABILITY", true)),
                ),
                approval,
            )
        },
        AccountCase("trial start", trialsMessage, "Personal is the required trial plan") { fixture, id ->
            fixture.trials.startUserTrial(
                id,
                PlatformSubscriptionTrialStartRequest(planCode = "BUSINESS", reason = "Synthetic trial"),
                approval,
            )
        },
        AccountCase("trial extend", trialsMessage, "Invalid trial end; use an ISO-8601 UTC timestamp") { fixture, id ->
            fixture.trials.extendUserTrial(
                id,
                PlatformSubscriptionTrialExtensionRequest("not-a-time", "Synthetic extension"),
                approval,
            )
        },
        AccountCase("trial end", subscriptionsMessage, null) { fixture, id ->
            fixture.transitions.endUserTrial(id, PlatformSubscriptionTrialEndRequest("Synthetic end"), approval)
        },
        AccountCase(
            "trial convert",
            subscriptionsMessage,
            "Seat capacity is only valid for an organization conversion",
        ) { fixture, id ->
            fixture.transitions.convertUserTrial(
                id,
                PlatformSubscriptionTrialConversionRequest(
                    billingFrequency = "MONTHLY",
                    currentPeriodEnd = "2030-01-01T00:00:00Z",
                    seatCapacity = 5,
                    reason = "Synthetic conversion",
                ),
                approval,
            )
        },
    )

    private fun account(temporary: Boolean, application: Boolean): AppUser =
        AppUser().apply {
            id = UUID.randomUUID()
            email = "account-${id.toString().take(8)}@process.test"
            isActive = true
            isTemporary = temporary
            this.application = if (application) Application() else null
        }

    @Test
    fun `an id that is not a UUID is refused before any account lookup`()
    {
        cases.forEach { case ->
            listOf("not-an-id", "", " ${UUID.randomUUID()}").forEach { value ->
                val fixture = Fixture(actor)

                val refusal = assertThrows(IllegalArgumentException::class.java, { case.invoke(fixture, value) }, case.label)

                assertEquals("Invalid app user ID format", refusal.message, "${case.label}: '$value'")
                verifyNoInteractions(fixture.appUserService, *fixture.downstream())
            }
        }
    }

    @Test
    fun `an unknown account is refused after one lookup with the parsed id`()
    {
        cases.forEach { case ->
            listOf(UUID.randomUUID().toString(), "1-1-1-1-1").forEach { value ->
                val fixture = Fixture(actor)

                val refusal = assertThrows(IllegalArgumentException::class.java, { case.invoke(fixture, value) }, case.label)

                assertEquals("App user not found", refusal.message, "${case.label}: '$value'")
                verify(fixture.appUserService).getByIdWithPerson(UUID.fromString(value))
                verifyNoMoreInteractions(fixture.appUserService)
                verifyNoInteractions(*fixture.downstream())
            }
        }
    }

    @Test
    fun `a temporary account or an application account is refused with the message of the entry point`()
    {
        cases.forEach { case ->
            listOf(
                account(temporary = true, application = false),
                account(temporary = false, application = true),
                account(temporary = true, application = true),
            ).forEach { ineligible ->
                val fixture = Fixture(actor)
                whenever(fixture.appUserService.getByIdWithPerson(ineligible.id)).thenReturn(ineligible)

                val refusal = assertThrows(
                    IllegalArgumentException::class.java,
                    { case.invoke(fixture, ineligible.id.toString()) },
                    case.label,
                )

                assertEquals(case.ineligibleMessage, refusal.message, case.label)
                verify(fixture.appUserService).getByIdWithPerson(ineligible.id)
                verifyNoMoreInteractions(fixture.appUserService)
                verifyNoInteractions(*fixture.downstream())
            }
        }
    }

    @Test
    fun `a registered individual account passes to the next check of the entry point`()
    {
        val lookupMessages = setOf(
            "Invalid app user ID format",
            "App user not found",
            subscriptionsMessage,
            featureEntitlementsMessage,
            trialsMessage,
        )
        cases.forEach { case ->
            val fixture = Fixture(actor)
            val eligible = account(temporary = false, application = false)
            whenever(fixture.appUserService.getByIdWithPerson(eligible.id)).thenReturn(eligible)

            val failure = runCatching { case.invoke(fixture, eligible.id.toString()) }.exceptionOrNull()

            if (case.nextStepMessage != null)
            {
                assertEquals(IllegalArgumentException::class.java, failure?.javaClass, "${case.label}: $failure")
                assertEquals(case.nextStepMessage, failure?.message, case.label)
            }
            else
            {
                assertFalse(failure is IllegalArgumentException && failure.message in lookupMessages, "${case.label}: $failure")
            }
            verify(fixture.appUserService).getByIdWithPerson(eligible.id)
        }
    }
}
