package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.auth.AuthSessionPolicy
import com.docuhyphen.app.api.model.auth.CurrentSessionRoles
import com.docuhyphen.app.api.model.dto.CurrentSessionDto
import com.docuhyphen.app.api.model.dto.EffectiveSubscriptionDto
import com.docuhyphen.app.api.model.dto.SessionOrganizationOptionDto
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.entity.OrganizationMembership
import com.docuhyphen.app.api.model.entity.UserSession
import java.time.Instant

object CurrentSessionDtoMapper
{
    private const val UNKNOWN_ORGANIZATION_NAME = "Unknown organization"

    fun toOrganizationOptionDto(
        membership: OrganizationMembership,
        organization: Organization?,
    ): SessionOrganizationOptionDto =
        SessionOrganizationOptionDto(
            organizationId = membership.organizationId,
            name = organization?.name ?: UNKNOWN_ORGANIZATION_NAME,
            isPrimary = membership.isPrimary,
            roles = membership.roles.map { it.name },
        )

    fun toDto(
        user: AppUser,
        roles: CurrentSessionRoles,
        availableOrganizations: List<SessionOrganizationOptionDto>,
        policy: AuthSessionPolicy,
        userSession: UserSession?,
        subscription: EffectiveSubscriptionDto?,
        now: Instant,
    ): CurrentSessionDto
    {
        val lastSeenAt = userSession?.lastSeenAt?.toInstant() ?: now
        return CurrentSessionDto(
            userId = user.id,
            email = user.email,
            appRoles = roles.appRoles.map { it.name },
            activeOrganizationId = roles.activeOrganizationId,
            organizationRoles = roles.organizationRoles.map { it.name },
            capabilities = roles.capabilities.map { it.name }.sorted(),
            availableOrganizations = availableOrganizations,
            idleTimeoutMinutes = policy.idleTimeoutMinutes,
            serverTimeEpochMs = now.toEpochMilli(),
            idleExpiresAtEpochMs = lastSeenAt.plusSeconds(policy.idleTimeoutMinutes * 60).toEpochMilli(),
            sessionExpiresAtEpochMs = userSession?.expiresAt?.toInstant()?.toEpochMilli(),
            subscription = subscription,
        )
    }
}
