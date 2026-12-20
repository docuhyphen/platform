package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.model.entity.OrganizationIdentityProviderConfig
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityProviderConfigRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class OrganizationIdentityProviderConfigLookupService @Inject constructor(
    private val organizationIdentityProviderConfigRepository: OrganizationIdentityProviderConfigRepository,
) {
    fun findActiveByOrganizationId(organizationId: UUID): List<OrganizationIdentityProviderConfig> =
        organizationIdentityProviderConfigRepository.findActiveByOrganizationId(organizationId)
}
