package com.docuhyphen.app.api.service.informationrequest.access

import com.docuhyphen.app.api.exception.SubscriptionDenialException
import com.docuhyphen.app.api.model.auth.authz.OwnerContext
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.InformationRequestOwnerType
import com.docuhyphen.app.api.model.entity.OrganizationSubscriptionPolicy
import com.docuhyphen.app.api.model.entity.UserSubscriptionPolicy
import com.docuhyphen.app.api.model.subscription.SubscriptionContext
import com.docuhyphen.app.api.repository.informationrequest.InformationRequestRepository
import com.docuhyphen.app.api.service.subscription.*
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class InformationRequestEntitlementGuardTest
{
    private val appUserId: UUID = UUID.randomUUID()
    private val organizationId: UUID = UUID.randomUUID()
    private val otherOrganizationId: UUID = UUID.randomUUID()

    private val policyService: SubscriptionPolicyService = mock()
    private val requestRepository: InformationRequestRepository = mock()

    @Test
    fun `a request is created only within the owner's open request allowance`()
    {
        givenUserPlan(commercialGrant = true)
        val exchange = personalExchange(appUserId)
        whenever(requestRepository.countOpenForOwner(InformationRequestOwnerType.USER, appUserId)).thenReturn(25L)

        val denial = assertThrows<SubscriptionDenialException> { guard().requireRequestCreation(exchange) }.denial

        assertEquals(SubscriptionDenialReason.PLAN_LIMIT_REACHED, denial.reason)
        whenever(requestRepository.countOpenForOwner(InformationRequestOwnerType.USER, appUserId)).thenReturn(24L)
        assertDoesNotThrow { guard().requireRequestCreation(exchange) }
    }

    @Test
    fun `an organization owned exchange with an admin entitlement reaches the capability`()
    {
        givenOrganizationPlan(organizationId, commercialGrant = true)
        val guard = guard()

        assertDoesNotThrow { guard.requireRequestMutation(organizationExchange(organizationId)) }
    }

    @Test
    fun `a personally owned exchange with an admin entitlement reaches the capability`()
    {
        givenUserPlan(commercialGrant = true)
        val guard = guard()

        assertDoesNotThrow { guard.requireRequestMutation(personalExchange(appUserId)) }
    }

    @Test
    fun `the owner consulted is the exchange owner, not another organization`()
    {
        givenOrganizationPlan(organizationId, commercialGrant = true)
        givenOrganizationPlan(otherOrganizationId, commercialGrant = false)
        whenever(policyService.featureOverrides(SubscriptionContext.forOrganization(otherOrganizationId)))
            .thenReturn(mapOf(GATED_FEATURE to false))
        val guard = guard()

        val refusal = assertThrows<SubscriptionDenialException> {
            guard.requireRequestMutation(organizationExchange(otherOrganizationId))
        }

        assertEquals(SubscriptionDenialReason.FEATURE_NOT_INCLUDED, refusal.denial.reason)
    }

    @Test
    fun `disabled enforcement allows an entitled capability`()
    {
        givenUserPlan(commercialGrant = true)
        val guard = guard(mode = SubscriptionEnforcementMode.OFF)

        assertDoesNotThrow { guard.requireRequestMutation(personalExchange(appUserId)) }
    }

    @Test
    fun `base plan grants access without an admin override`()
    {
        givenUserPlan(commercialGrant = false)
        val guard = guard()

        assertDoesNotThrow {
            guard.requireRequestMutation(personalExchange(appUserId))
        }
    }

    @Test
    fun `report-only enforcement reaches an entitled capability`()
    {
        givenUserPlan(commercialGrant = true)
        val guard = guard(mode = SubscriptionEnforcementMode.REPORT_ONLY)

        assertDoesNotThrow { guard.requireRequestMutation(personalExchange(appUserId)) }
    }

    @Test
    fun `an active owner is not operationally suspended`()
    {
        givenUserPlan(commercialGrant = true, status = SubscriptionStatus.ACTIVE)
        val guard = guard()

        assertDoesNotThrow { guard.requireNotOperationallySuspended(personalExchange(appUserId)) }
    }

    @Test
    fun `a suspended owner is denied even when enforcement is disabled`()
    {
        givenUserPlan(commercialGrant = true, status = SubscriptionStatus.SUSPENDED)
        val guard = guard(mode = SubscriptionEnforcementMode.OFF)

        assertThrows<SubscriptionDenialException> {
            guard.requireNotOperationallySuspended(personalExchange(appUserId))
        }
    }

    @Test
    fun `a suspended owner cannot change a draft even when enforcement is disabled`()
    {
        givenUserPlan(commercialGrant = true, status = SubscriptionStatus.SUSPENDED)
        val guard = guard(mode = SubscriptionEnforcementMode.OFF)

        val refusal = assertThrows<SubscriptionDenialException> {
            guard.requireRequestMutation(personalExchange(appUserId))
        }
        assertEquals(SubscriptionDenialReason.SUBSCRIPTION_SUSPENDED, refusal.denial.reason)
    }

    @Test
    fun `a past-due owner is not treated as operationally suspended`()
    {
        givenUserPlan(commercialGrant = true, status = SubscriptionStatus.PAST_DUE)
        val guard = guard()

        assertDoesNotThrow { guard.requireNotOperationallySuspended(personalExchange(appUserId)) }
    }

    @Test
    fun `a canceled owner is not treated as operationally suspended`()
    {
        givenUserPlan(commercialGrant = true, status = SubscriptionStatus.CANCELED)
        val guard = guard()

        assertDoesNotThrow { guard.requireNotOperationallySuspended(personalExchange(appUserId)) }
    }

    @Test
    fun `an organization whose override turns Information Requests off is refused everything`() {
        givenOrganizationPlan(organizationId, commercialGrant = false)
        whenever(policyService.featureOverrides(SubscriptionContext.forOrganization(organizationId)))
            .thenReturn(mapOf(GATED_FEATURE to false))
        val guard = guard()

        assertTrue(guard.featureTurnedOff(organizationExchange(organizationId)))
        assertTrue(guard.featureTurnedOff(OwnerContext.Organization(organizationId)))
        assertEquals(
            SubscriptionDenialReason.FEATURE_NOT_INCLUDED.name,
            guard.featureRefusalFor(OwnerContext.Organization(organizationId))?.reasonCode,
        )
        val refusal = assertThrows<SubscriptionDenialException> {
            guard.requireFeatureTurnedOn(organizationExchange(organizationId))
        }
        assertEquals(SubscriptionDenialReason.FEATURE_NOT_INCLUDED, refusal.denial.reason)
    }

    @Test
    fun `an owner whose plan includes Information Requests keeps them turned on`() {
        givenOrganizationPlan(organizationId, commercialGrant = false)
        val guard = guard()

        assertFalse(guard.featureTurnedOff(OwnerContext.Organization(organizationId)))
        assertNull(guard.featureRefusalFor(OwnerContext.Organization(organizationId)))
        assertDoesNotThrow { guard.requireFeatureTurnedOn(SubscriptionContext.forOrganization(organizationId)) }
    }

    @Test
    fun `report only and disabled enforcement never turn Information Requests off`() {
        givenOrganizationPlan(organizationId, commercialGrant = false)
        whenever(policyService.featureOverrides(SubscriptionContext.forOrganization(organizationId)))
            .thenReturn(mapOf(GATED_FEATURE to false))

        listOf(SubscriptionEnforcementMode.REPORT_ONLY, SubscriptionEnforcementMode.OFF).forEach { mode ->
            val guard = guard(mode)

            assertFalse(guard.featureTurnedOff(OwnerContext.Organization(organizationId)))
            assertNull(guard.featureRefusalFor(OwnerContext.Organization(organizationId)))
            assertDoesNotThrow { guard.requireFeatureTurnedOn(organizationExchange(organizationId)) }
        }
    }

    @Test
    fun `a person on a plan without Information Requests is turned off while platform records never are`() {
        whenever(policyService.findUserPolicy(appUserId)).thenReturn(
            UserSubscriptionPolicy().apply {
                this.appUserId = this@InformationRequestEntitlementGuardTest.appUserId
                this.planCode = PlanCode.FREE.name
                this.subscriptionStatus = SubscriptionStatus.ACTIVE.name
            },
        )
        whenever(policyService.featureOverrides(SubscriptionContext.forUser(appUserId))).thenReturn(emptyMap())
        val guard = guard()

        assertTrue(guard.featureTurnedOff(OwnerContext.Personal(appUserId)))
        assertFalse(guard.featureTurnedOff(OwnerContext.Platform))
        assertNull(guard.featureRefusalFor(OwnerContext.Platform))
    }

    private fun guard(
        mode: SubscriptionEnforcementMode = SubscriptionEnforcementMode.ENFORCE,
    ) = InformationRequestEntitlementGuard(
        requestRepository = requestRepository,
        subscriptionAccessService = SubscriptionAccessService(
            subscriptionPolicyService = policyService,
            subscriptionUsageService = SubscriptionUsageService(
                mock<ExchangeUsageCounter>(),
                mock<OrganizationSeatCounter>(),
            ),
            enforcementConfigService = SubscriptionEnforcementConfigService(mode.name),
        ),
    )

    private fun organizationExchange(owner: UUID) = Exchange().apply { ownerOrganizationId = owner }

    private fun personalExchange(owner: UUID) = Exchange().apply { ownerUserId = owner }

    private fun givenUserPlan(commercialGrant: Boolean, status: SubscriptionStatus = SubscriptionStatus.ACTIVE)
    {
        whenever(policyService.findUserPolicy(appUserId)).thenReturn(
            UserSubscriptionPolicy().apply {
                this.appUserId = this@InformationRequestEntitlementGuardTest.appUserId
                this.planCode = PlanCode.PERSONAL.name
                this.subscriptionStatus = status.name
            },
        )
        whenever(policyService.featureOverrides(SubscriptionContext.forUser(appUserId)))
            .thenReturn(if (commercialGrant) mapOf(GATED_FEATURE to true) else emptyMap())
    }

    private fun givenOrganizationPlan(owner: UUID, commercialGrant: Boolean)
    {
        whenever(policyService.findOrganizationPolicy(owner)).thenReturn(
            OrganizationSubscriptionPolicy().apply {
                this.tierCode = PlanCode.BUSINESS.name
                this.subscriptionStatus = SubscriptionStatus.ACTIVE.name
            },
        )
        whenever(policyService.featureOverrides(SubscriptionContext.forOrganization(owner)))
            .thenReturn(if (commercialGrant) mapOf(GATED_FEATURE to true) else emptyMap())
    }

    private companion object
    {
        val GATED_FEATURE = PlanFeature.INFORMATION_REQUESTS
    }
}
