package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.model.auth.AuthSessionPolicy
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.identity.OrganizationIdentityProviderConfigLookupService
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import jakarta.enterprise.context.RequestScoped
import jakarta.inject.Inject

@RequestScoped
class AuthSessionPolicyService @Inject constructor(
    private val organizationLookupService: OrganizationLookupService,
    private val organizationIdentityProviderConfigLookupService: OrganizationIdentityProviderConfigLookupService,
    private val configurationService: ConfigurationService,
)
{
    fun resolveForOrganization(organizationId: java.util.UUID): AuthSessionPolicy
    {
        val defaults = AuthSessionPolicy(
            accessTokenExpiryMinutes = configurationService.getAccessTokenExpiryMinutes(),
            refreshTokenExpiryMinutes = configurationService.getRefreshTokenExpiryMinutes(),
            maxSessionDurationHours = configurationService.getDefaultSessionMaxDurationHours(),
            idleTimeoutMinutes = configurationService.getIdleTimeoutMinutes(),
        )

        val activeConfigs = organizationIdentityProviderConfigLookupService.findActiveByOrganizationId(organizationId)
        if (activeConfigs.isEmpty())
        {
            return applyGuardrails(defaults)
        }

        val policy = AuthSessionPolicy(
            accessTokenExpiryMinutes = activeConfigs.mapNotNull { it.accessTokenExpiryMinutes }.minOrNull()
                ?: defaults.accessTokenExpiryMinutes,
            refreshTokenExpiryMinutes = activeConfigs.mapNotNull { it.refreshTokenExpiryMinutes }.minOrNull()
                ?: defaults.refreshTokenExpiryMinutes,
            maxSessionDurationHours = activeConfigs.mapNotNull { it.maxSessionDurationHours }.minOrNull()
                ?: defaults.maxSessionDurationHours,
            idleTimeoutMinutes = activeConfigs.mapNotNull { it.idleTimeoutMinutes }.minOrNull()
                ?: defaults.idleTimeoutMinutes,
        )

        return applyGuardrails(policy)
    }

    fun resolveForAppUser(appUser: AppUser): AuthSessionPolicy
    {
        val personId = appUser.person?.id ?: return resolveForFallbackDefaults()
        val organization = organizationLookupService.findByAppUserIdAndPersonId(appUser.id, personId)
            ?: return resolveForFallbackDefaults()
        return resolveForOrganization(organization.id)
    }

    private fun resolveForFallbackDefaults(): AuthSessionPolicy
    {
        return applyGuardrails(
            AuthSessionPolicy(
                accessTokenExpiryMinutes = configurationService.getAccessTokenExpiryMinutes(),
                refreshTokenExpiryMinutes = configurationService.getRefreshTokenExpiryMinutes(),
                maxSessionDurationHours = configurationService.getDefaultSessionMaxDurationHours(),
                idleTimeoutMinutes = configurationService.getIdleTimeoutMinutes(),
            )
        )
    }

    private fun applyGuardrails(policy: AuthSessionPolicy): AuthSessionPolicy
    {
        return AuthSessionPolicy(
            accessTokenExpiryMinutes = policy.accessTokenExpiryMinutes
                .coerceIn(
                    configurationService.getMinAccessTokenExpiryMinutes(),
                    configurationService.getMaxAccessTokenExpiryMinutes(),
                ),
            refreshTokenExpiryMinutes = policy.refreshTokenExpiryMinutes
                .coerceIn(
                    configurationService.getMinRefreshTokenExpiryMinutes(),
                    configurationService.getMaxRefreshTokenExpiryMinutes(),
                ),
            maxSessionDurationHours = policy.maxSessionDurationHours
                .coerceIn(
                    configurationService.getMinSessionMaxDurationHours(),
                    configurationService.getMaxSessionMaxDurationHours(),
                ),
            idleTimeoutMinutes = policy.idleTimeoutMinutes
                .coerceIn(
                    configurationService.getMinIdleTimeoutMinutes(),
                    configurationService.getMaxIdleTimeoutMinutes(),
                ),
        )
    }
}
