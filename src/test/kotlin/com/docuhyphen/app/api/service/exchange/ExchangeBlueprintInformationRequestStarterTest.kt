package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.subscription.SubscriptionContext
import com.docuhyphen.app.api.service.blueprint.BlueprintDefinitionService
import com.docuhyphen.app.api.service.informationrequest.access.InformationRequestEntitlementGuard
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class ExchangeBlueprintInformationRequestStarterTest
{
    private val blueprints = mock<BlueprintDefinitionService>()
    private val entitlementGuard = mock<InformationRequestEntitlementGuard>()
    private val starter = ExchangeBlueprintInformationRequestStarter(
        blueprintDefinitionService = blueprints,
        blueprintInstantiationService = mock(),
        partyAssignments = mock(),
        accessContextFactory = mock(),
        entitlementGuard = entitlementGuard,
        entityManager = mock(),
    )

    @Test
    fun `a Blueprint starts no Information Request while the Exchange owner has them turned off`()
    {
        val organizationId = UUID.randomUUID()
        whenever(entitlementGuard.featureTurnedOff(SubscriptionContext.forOrganization(organizationId))).thenReturn(true)

        val start = starter.prepare(UUID.randomUUID(), UUID.randomUUID(), organizationId)

        assertNull(start)
        verify(blueprints, never()).resolveInformationRequestTemplateVersionForInstantiation(any())
    }

    @Test
    fun `a personal Exchange answers to the initiator's own plan`()
    {
        val initiatorId = UUID.randomUUID()
        whenever(entitlementGuard.featureTurnedOff(SubscriptionContext.forUser(initiatorId))).thenReturn(true)

        assertNull(starter.prepare(UUID.randomUUID(), initiatorId, null))
        verify(blueprints, never()).resolveInformationRequestTemplateVersionForInstantiation(any())
    }
}
