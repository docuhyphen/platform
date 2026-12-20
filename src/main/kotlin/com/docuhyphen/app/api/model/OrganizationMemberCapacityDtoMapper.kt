package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.OrgMemberCapacityDto
import com.docuhyphen.app.api.model.subscription.EffectiveSubscription
import com.docuhyphen.app.api.model.subscription.SubscriptionUsage
import java.util.*

object OrganizationMemberCapacityDtoMapper
{
    fun toDto(organizationId: UUID, subscription: EffectiveSubscription, usage: SubscriptionUsage): OrgMemberCapacityDto =
        OrgMemberCapacityDto(
            organizationId = organizationId,
            tierCode = subscription.planCode.name,
            maxUsers = subscription.effectiveSeatCapacity(),
            activeUsers = usage.activeSeats ?: 0,
        )
}
