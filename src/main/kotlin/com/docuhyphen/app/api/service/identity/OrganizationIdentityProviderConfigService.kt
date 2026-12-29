package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.interceptor.EnforceAdminAction
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.entity.OrganizationIdentityProviderConfig
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityProviderConfigRepository
import com.docuhyphen.app.api.model.api.OrganizationAuthSessionPolicyUpdateRequest
import com.docuhyphen.app.api.model.api.OrganizationIdpConfigRequest
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.subscription.OrganizationFeatureSubscriptionGuard
import com.docuhyphen.app.api.service.subscription.PlanFeature
import io.quarkus.security.UnauthorizedException
import jakarta.enterprise.context.RequestScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@RequestScoped
class OrganizationIdentityProviderConfigService @Inject constructor(
    private val organizationIdentityProviderConfigRepository: OrganizationIdentityProviderConfigRepository,
    private val organizationLookupService: OrganizationLookupService,
    private val authTokenContext: AuthTokenContext,
    private val authAuditService: AuthAuditService,
    private val configurationService: ConfigurationService,
    private val userRoleService: UserRoleService,
    private val subscriptionGuard: OrganizationFeatureSubscriptionGuard,
)
{
    companion object
    {
        const val INTERNAL_PROVIDER = "INTERNAL"
    }

    fun list(organizationId: String): List<OrganizationIdentityProviderConfig>
    {
        val actor = requireOrgAdminForOrganization(organizationId)
        val orgId = requireUuid(organizationId, "organization ID")

        return organizationIdentityProviderConfigRepository.findByOrganizationId(orgId)
            .also {
                authAuditService.emit(
                    action = "ORG_IDP_CONFIG_LIST",
                    outcome = "SUCCESS",
                    actorId = actor.id,
                    organizationId = orgId,
                    reason = "Organization admin listed IdP configs",
                )
            }
    }

    @EnforceAdminAction("ORG_IDP_CONFIG_CREATE")
    @Transactional
    fun create(
        organizationId: String,
        request: OrganizationIdpConfigRequest,
        adminApprovalContext: AdminApprovalContext,
    ): OrganizationIdentityProviderConfig
    {
        val actor = requireOrgAdminForOrganization(organizationId)
        val organization = requireOrganization(organizationId)
        subscriptionGuard.requireMutation(organization.id, PlanFeature.IDENTITY_AND_INTEGRATIONS)

        validateRequest(request)
        requireOwnClientSecretRef(organization.id, request, storedRef = null)
        ensureProviderUniqueWithinOrganization(organization.id, request.provider, null)

        val entity = OrganizationIdentityProviderConfig().apply {
            this.organization = organization
            applyRequest(this, request)
            this.createdDate = Timestamp.from(Instant.now())
            this.updatedDate = this.createdDate
            this.createdBy = actor.id
            this.updatedBy = actor.id
        }

        organizationIdentityProviderConfigRepository.save(entity)

        authAuditService.emit(
            action = "ORG_IDP_CONFIG_CREATE",
            outcome = "SUCCESS",
            actorId = actor.id,
            organizationId = organization.id,
            requestId = adminApprovalContext.requestId,
            reason = "Organization admin created IdP config",
            beforeSnapshot = null,
            afterSnapshot = snapshot(entity),
        )

        return entity
    }

    @EnforceAdminAction("ORG_IDP_CONFIG_UPDATE")
    @Transactional
    fun update(
        organizationId: String,
        configId: String,
        request: OrganizationIdpConfigRequest,
        adminApprovalContext: AdminApprovalContext,
    ): OrganizationIdentityProviderConfig
    {
        val actor = requireOrgAdminForOrganization(organizationId)
        val orgId = requireUuid(organizationId, "organization ID")
        subscriptionGuard.requireMutation(orgId, PlanFeature.IDENTITY_AND_INTEGRATIONS)

        validateRequest(request)

        val config = requireConfigBelongsToOrg(orgId, configId)
        val beforeSnapshot = snapshot(config)

        requireOwnClientSecretRef(orgId, request, storedRef = config.clientSecretRef)
        ensureProviderUniqueWithinOrganization(orgId, request.provider, config.id)

        applyRequest(config, request)
        config.updatedDate = Timestamp.from(Instant.now())
        config.updatedBy = actor.id

        organizationIdentityProviderConfigRepository.update(config)

        authAuditService.emit(
            action = "ORG_IDP_CONFIG_UPDATE",
            outcome = "SUCCESS",
            actorId = actor.id,
            organizationId = orgId,
            requestId = adminApprovalContext.requestId,
            reason = "Organization admin updated IdP config",
            beforeSnapshot = beforeSnapshot,
            afterSnapshot = snapshot(config),
        )

        return config
    }

    @EnforceAdminAction("ORG_IDP_CONFIG_DELETE")
    @Transactional
    fun delete(
        organizationId: String,
        configId: String,
        adminApprovalContext: AdminApprovalContext,
    )
    {
        val actor = requireOrgAdminForOrganization(organizationId)
        val orgId = requireUuid(organizationId, "organization ID")
        subscriptionGuard.requireMutation(orgId, PlanFeature.IDENTITY_AND_INTEGRATIONS)

        val config = requireConfigBelongsToOrg(orgId, configId)
        val beforeSnapshot = snapshot(config)

        organizationIdentityProviderConfigRepository.delete(config)

        authAuditService.emit(
            action = "ORG_IDP_CONFIG_DELETE",
            outcome = "SUCCESS",
            actorId = actor.id,
            organizationId = orgId,
            requestId = adminApprovalContext.requestId,
            reason = "Organization admin deleted IdP config",
            beforeSnapshot = beforeSnapshot,
            afterSnapshot = "deleted",
        )
    }

    fun listForPolicyView(organizationId: String): List<OrganizationIdentityProviderConfig>
    {
        requireOrgAdminForOrganization(organizationId)
        val orgId = requireUuid(organizationId, "organization ID")
        return organizationIdentityProviderConfigRepository.findByOrganizationId(orgId)
    }

    @EnforceAdminAction("ORG_AUTH_EXCHANGE_POLICY_UPDATE", requireStepUp = false)
    @Transactional
    fun updateSessionPolicyFields(
        organizationId: String,
        configId: String,
        request: OrganizationAuthSessionPolicyUpdateRequest,
        adminApprovalContext: AdminApprovalContext,
    ): OrganizationIdentityProviderConfig
    {
        val actor = requireOrgAdminForOrganization(organizationId)
        val orgId = requireUuid(organizationId, "organization ID")
        subscriptionGuard.requireMutation(orgId, PlanFeature.IDENTITY_AND_INTEGRATIONS)

        validateSessionPolicyRequest(request)

        val config = requireConfigBelongsToOrg(orgId, configId)
        val beforeSnapshot = snapshot(config)

        config.accessTokenExpiryMinutes = request.accessTokenExpiryMinutes
            ?.coerceIn(
                configurationService.getMinAccessTokenExpiryMinutes(),
                configurationService.getMaxAccessTokenExpiryMinutes(),
            )
        config.refreshTokenExpiryMinutes = request.refreshTokenExpiryMinutes
            ?.coerceIn(
                configurationService.getMinRefreshTokenExpiryMinutes(),
                configurationService.getMaxRefreshTokenExpiryMinutes(),
            )
        config.maxSessionDurationHours = request.maxSessionDurationHours
            ?.coerceIn(
                configurationService.getMinSessionMaxDurationHours(),
                configurationService.getMaxSessionMaxDurationHours(),
            )
        config.idleTimeoutMinutes = request.idleTimeoutMinutes
            ?.coerceIn(
                configurationService.getMinIdleTimeoutMinutes(),
                configurationService.getMaxIdleTimeoutMinutes(),
            )
        config.updatedDate = Timestamp.from(Instant.now())
        config.updatedBy = actor.id

        organizationIdentityProviderConfigRepository.update(config)

        authAuditService.emit(
            action = "ORG_AUTH_EXCHANGE_POLICY_UPDATE",
            outcome = "SUCCESS",
            actorId = actor.id,
            organizationId = orgId,
            requestId = adminApprovalContext.requestId,
            reason = "Organization admin updated IdP auth session policy fields",
            beforeSnapshot = beforeSnapshot,
            afterSnapshot = snapshot(config),
        )

        return config
    }

    private fun validateSessionPolicyRequest(request: OrganizationAuthSessionPolicyUpdateRequest)
    {
        if (request.accessTokenExpiryMinutes != null && request.accessTokenExpiryMinutes <= 0)
        {
            throw IllegalArgumentException("Access token expiry must be greater than 0")
        }
        if (request.refreshTokenExpiryMinutes != null && request.refreshTokenExpiryMinutes <= 0)
        {
            throw IllegalArgumentException("Refresh token expiry must be greater than 0")
        }
        if (request.maxSessionDurationHours != null && request.maxSessionDurationHours <= 0)
        {
            throw IllegalArgumentException("Max session duration must be greater than 0")
        }
        if (request.idleTimeoutMinutes != null && request.idleTimeoutMinutes <= 0)
        {
            throw IllegalArgumentException("Idle timeout must be greater than 0")
        }
    }

    private fun requireOwnClientSecretRef(
        organizationId: UUID,
        request: OrganizationIdpConfigRequest,
        storedRef: String?,
    )
    {
        val requestedRef = request.clientSecretRef?.trim()?.takeIf { it.isNotBlank() } ?: return
        if (requestedRef == storedRef?.trim())
        {
            return
        }

        val ownedPrefix = "${configurationService.getOrgIdpSecretsPrefix().trimEnd('/')}/$organizationId/"
        if (!requestedRef.startsWith(ownedPrefix) || requestedRef.length == ownedPrefix.length)
        {
            throw IllegalArgumentException(
                "Client secret reference must start with $ownedPrefix and end with a secret name"
            )
        }
    }

    private fun applyRequest(entity: OrganizationIdentityProviderConfig, request: OrganizationIdpConfigRequest)
    {
        val normalizedProvider = request.provider.trim().uppercase()
        entity.provider = normalizedProvider
        entity.clientId = request.clientId?.trim()?.takeIf { it.isNotBlank() }
        entity.clientSecretRef = request.clientSecretRef?.trim()?.takeIf { it.isNotBlank() }
        entity.tenantId = request.tenantId?.trim()?.takeIf { it.isNotBlank() }
        entity.scopes = normalizeList(request.scopes)
        entity.isActive = request.isActive
        entity.accessTokenExpiryMinutes = request.accessTokenExpiryMinutes
        entity.refreshTokenExpiryMinutes = request.refreshTokenExpiryMinutes
        entity.maxSessionDurationHours = request.maxSessionDurationHours
        entity.idleTimeoutMinutes = request.idleTimeoutMinutes
        entity.oidcIssuer = request.oidcIssuer?.trim()?.takeIf { it.isNotBlank() }
        entity.allowedAudiences = normalizeList(request.allowedAudiences)
        entity.allowedAlgs = normalizeList(request.allowedAlgs)
        entity.requiredClaims = normalizeList(request.requiredClaims)
    }

    private fun ensureProviderUniqueWithinOrganization(orgId: UUID, provider: String, excludedConfigId: UUID?)
    {
        val normalizedProvider = provider.trim().uppercase()
        val exists = organizationIdentityProviderConfigRepository.findByOrganizationId(orgId)
            .filter { it.id != excludedConfigId }
            .any { it.provider.trim().uppercase() == normalizedProvider }

        if (exists)
        {
            throw IllegalArgumentException("Provider configuration already exists for this organization")
        }
    }

    private fun validateRequest(request: OrganizationIdpConfigRequest)
    {
        if (request.provider.isBlank())
        {
            throw IllegalArgumentException("Provider is required")
        }

        val isInternal = request.provider.trim().equals(INTERNAL_PROVIDER, ignoreCase = true)

        if (!isInternal)
        {
            if (request.clientId.isNullOrBlank())
            {
                throw IllegalArgumentException("Client ID is required")
            }

            if (request.clientSecretRef.isNullOrBlank())
            {
                throw IllegalArgumentException("Client secret reference is required")
            }
        }

        if (request.accessTokenExpiryMinutes != null && request.accessTokenExpiryMinutes <= 0)
        {
            throw IllegalArgumentException("Access token expiry must be greater than 0")
        }

        if (request.refreshTokenExpiryMinutes != null && request.refreshTokenExpiryMinutes <= 0)
        {
            throw IllegalArgumentException("Refresh token expiry must be greater than 0")
        }

        if (request.maxSessionDurationHours != null && request.maxSessionDurationHours <= 0)
        {
            throw IllegalArgumentException("Max session duration must be greater than 0")
        }

        if (request.idleTimeoutMinutes != null && request.idleTimeoutMinutes <= 0)
        {
            throw IllegalArgumentException("Idle timeout must be greater than 0")
        }
    }

    @Transactional
    fun ensureInternalConfig(organizationId: UUID): OrganizationIdentityProviderConfig
    {
        val existing = organizationIdentityProviderConfigRepository
            .findActiveByOrganizationIdAndProvider(organizationId, INTERNAL_PROVIDER)
        if (existing != null) return existing

        val priorInactive = organizationIdentityProviderConfigRepository
            .findByOrganizationId(organizationId)
            .firstOrNull { it.provider.trim().equals(INTERNAL_PROVIDER, ignoreCase = true) }
        if (priorInactive != null) return priorInactive

        val organization = organizationLookupService.findById(organizationId)
            ?: throw IllegalArgumentException("Organization not found")

        val entity = OrganizationIdentityProviderConfig().apply {
            this.organization = organization
            this.provider = INTERNAL_PROVIDER
            this.clientId = null
            this.clientSecretRef = null
            this.isActive = true
            this.createdDate = Timestamp.from(Instant.now())
            this.updatedDate = this.createdDate
        }
        organizationIdentityProviderConfigRepository.save(entity)
        return entity
    }

    private fun requireOrgAdminForOrganization(organizationId: String): com.docuhyphen.app.api.model.entity.AppUser
    {
        val currentUser = authTokenContext.authToken.appUser
            ?: throw UnauthorizedException("User is not authenticated")

        val orgId = requireUuid(organizationId, "organization ID")

        if (!userRoleService.isOrgAdminIn(currentUser.id, orgId))
        {
            throw UnauthorizedException("User does not have permission to manage organization IdP configuration")
        }

        return currentUser
    }

    private fun requireOrganization(organizationId: String): Organization
    {
        val orgId = requireUuid(organizationId, "organization ID")
        return organizationLookupService.findById(orgId)
            ?: throw IllegalArgumentException("Organization not found")
    }

    private fun requireConfigBelongsToOrg(orgId: UUID, configId: String): OrganizationIdentityProviderConfig
    {
        val id = requireUuid(configId, "IdP config ID")
        val config = organizationIdentityProviderConfigRepository.findById(id)
            ?: throw IllegalArgumentException("IdP config not found")

        if (config.organization?.id != orgId)
        {
            throw UnauthorizedException("IdP config does not belong to target organization")
        }

        return config
    }

    private fun requireUuid(value: String, label: String): UUID
    {
        return runCatching { UUID.fromString(value) }
            .getOrElse { throw IllegalArgumentException("Invalid $label format") }
    }

    private fun normalizeList(values: List<String>): String?
    {
        val cleaned = values.map { it.trim() }.filter { it.isNotBlank() }
        return if (cleaned.isEmpty()) null else cleaned.joinToString(",")
    }

    private fun snapshot(config: OrganizationIdentityProviderConfig): String
    {
        return "id=${config.id};provider=${config.provider};clientId=${config.clientId};clientSecretRef=${config.clientSecretRef};tenantId=${config.tenantId};isActive=${config.isActive};scopes=${config.scopes};accessTokenExpiryMinutes=${config.accessTokenExpiryMinutes};refreshTokenExpiryMinutes=${config.refreshTokenExpiryMinutes};maxSessionDurationHours=${config.maxSessionDurationHours};idleTimeoutMinutes=${config.idleTimeoutMinutes};oidcIssuer=${config.oidcIssuer};allowedAudiences=${config.allowedAudiences};allowedAlgs=${config.allowedAlgs};requiredClaims=${config.requiredClaims}"
    }
}

