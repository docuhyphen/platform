package com.docuhyphen.app.api.service.subscription

import com.docuhyphen.app.api.model.entity.SubscriptionFeatureEntitlement
import com.docuhyphen.app.api.model.subscription.FeatureEntitlementDecision
import com.docuhyphen.app.api.model.subscription.FeatureEntitlementReplacement
import com.docuhyphen.app.api.model.subscription.SubscriptionContext
import com.docuhyphen.app.api.repository.subscription.SubscriptionFeatureEntitlementRepository
import com.docuhyphen.app.api.service.auth.AuthAuditService
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class SubscriptionFeatureEntitlementAdminServiceTest
{
    private val organizationId: UUID = UUID.randomUUID()
    private val appUserId: UUID = UUID.randomUUID()
    private val actorId: UUID = UUID.randomUUID()

    private val repository: SubscriptionFeatureEntitlementRepository = mock()
    private val audit: AuthAuditService = mock()
    private val service = SubscriptionFeatureEntitlementAdminService(repository, audit)

    @Test
    fun `a decision recorded for a person names the person as its owner`()
    {
        whenever(repository.findByAppUserId(appUserId)).thenReturn(emptyList())

        replaceAsAppAdmin(
            owner = SubscriptionContext.forUser(appUserId),
            requested = listOf(FeatureEntitlementDecision("PROCESS_CAPABILITY", true)),
        )

        val saved = argumentCaptor<SubscriptionFeatureEntitlement>()
        verify(repository).save(saved.capture())
        assertEquals(SubscriptionOwnerType.USER.name, saved.firstValue.ownerType)
        assertEquals(appUserId, saved.firstValue.appUserId)
        assertNull(saved.firstValue.organizationId)
        assertEquals(actorId, saved.firstValue.updatedByAppUserId)
    }

    @Test
    fun `a decision recorded for an organization names the organization as its owner`()
    {
        whenever(repository.findByOrganizationId(organizationId)).thenReturn(emptyList())

        replaceAsAppAdmin(
            owner = SubscriptionContext.forOrganization(organizationId),
            requested = listOf(FeatureEntitlementDecision("PROCESS_CAPABILITY", false)),
        )

        val saved = argumentCaptor<SubscriptionFeatureEntitlement>()
        verify(repository).save(saved.capture())
        assertEquals(SubscriptionOwnerType.ORGANIZATION.name, saved.firstValue.ownerType)
        assertEquals(organizationId, saved.firstValue.organizationId)
        assertNull(saved.firstValue.appUserId)
    }

    @Test
    fun `a replacement reads and rewrites only the decisions of the owner it names`()
    {
        whenever(repository.findByAppUserId(appUserId)).thenReturn(emptyList())

        replaceAsAppAdmin(
            owner = SubscriptionContext.forUser(appUserId),
            requested = listOf(FeatureEntitlementDecision("PROCESS_CAPABILITY", true)),
        )

        verify(repository, never()).findByOrganizationId(any())
    }

    @Test
    fun `codes are normalized and decisions the request omits are withdrawn`()
    {
        val removed = personalDecision("RETIRED_CAPABILITY", true)
        val retained = personalDecision("PROCESS_CAPABILITY", false)
        whenever(repository.findByAppUserId(appUserId)).thenReturn(listOf(removed, retained))

        replaceAsAppAdmin(
            owner = SubscriptionContext.forUser(appUserId),
            requested = listOf(FeatureEntitlementDecision("  process_capability  ", true)),
        )

        verify(repository).delete(removed)
        verify(repository).update(retained)
        verify(repository, never()).save(any())
        assertTrue(retained.isEnabled)
    }

    @Test
    fun `duplicate normalized codes are refused before anything is written`()
    {
        val exception = assertThrows(IllegalArgumentException::class.java) {
            replaceAsAppAdmin(
                owner = SubscriptionContext.forUser(appUserId),
                requested = listOf(
                    FeatureEntitlementDecision("PROCESS_CAPABILITY", true),
                    FeatureEntitlementDecision("process_capability", false),
                ),
            )
        }

        assertEquals("Feature entitlement codes must be unique", exception.message)
        verify(repository, never()).save(any())
        verify(repository, never()).update(any())
        verify(repository, never()).delete(any())
        verifyNoInteractions(audit)
    }

    @Test
    fun `a code outside the stored shape is refused before anything is written`()
    {
        assertThrows(IllegalArgumentException::class.java) {
            replaceAsAppAdmin(
                owner = SubscriptionContext.forUser(appUserId),
                requested = listOf(FeatureEntitlementDecision("process capability", true)),
            )
        }

        verify(repository, never()).save(any())
        verifyNoInteractions(audit)
    }

    @Test
    fun `more decisions than one owner may hold are refused before anything is written`()
    {
        val requested = (1..101).map { FeatureEntitlementDecision("PROCESS_CAPABILITY_$it", true) }

        assertThrows(IllegalArgumentException::class.java) {
            replaceAsAppAdmin(
                owner = SubscriptionContext.forUser(appUserId),
                requested = requested,
            )
        }

        verify(repository, never()).save(any())
        verifyNoInteractions(audit)
    }

    @Test
    fun `the owner's stored decisions are read from the column that belongs to the owner kind`()
    {
        val personal = personalDecision("PROCESS_CAPABILITY", true)
        whenever(repository.findByAppUserId(appUserId)).thenReturn(listOf(personal))

        val decisions = service.findDecisions(SubscriptionContext.forUser(appUserId))

        assertEquals(listOf(personal), decisions)
        verify(repository, never()).findByOrganizationId(any())
    }

    @Test
    fun `a replacement reports the state on either side of it in code order`()
    {
        val withdrawn = personalDecision("WITHDRAWN_CAPABILITY", true)
        val granted = personalDecision("PROCESS_CAPABILITY", false)
        whenever(repository.findByAppUserId(appUserId))
            .thenReturn(listOf(withdrawn, granted))
            .thenReturn(listOf(granted))

        val replacement = replaceAsAppAdmin(
            owner = SubscriptionContext.forUser(appUserId),
            requested = listOf(FeatureEntitlementDecision("PROCESS_CAPABILITY", true)),
        )

        assertEquals(
            "PROCESS_CAPABILITY=false,WITHDRAWN_CAPABILITY=true",
            replacement.beforeSnapshot,
        )
        assertEquals("PROCESS_CAPABILITY=true", replacement.afterSnapshot)
        assertEquals(listOf(granted), replacement.entitlements)
    }

    private fun replaceAsAppAdmin(
        owner: SubscriptionContext,
        requested: List<FeatureEntitlementDecision>,
    ): FeatureEntitlementReplacement = service.replaceDecisionsAsAppAdmin(
        owner = owner,
        requested = requested,
        actorId = actorId,
        changeReason = null,
        requestId = null,
        auditAction = "process.feature_entitlements.replace",
        auditTargetType = "PROCESS_OWNER",
        defaultReason = "Synthetic default",
    )

    private fun personalDecision(code: String, enabled: Boolean): SubscriptionFeatureEntitlement =
        SubscriptionFeatureEntitlement().apply {
            ownerType = SubscriptionOwnerType.USER.name
            appUserId = this@SubscriptionFeatureEntitlementAdminServiceTest.appUserId
            featureCode = code
            isEnabled = enabled
            updatedByAppUserId = actorId
        }
}
