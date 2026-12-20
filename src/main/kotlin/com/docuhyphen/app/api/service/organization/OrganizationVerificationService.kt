package com.docuhyphen.app.api.service.organization

import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.repository.organization.OrganizationRepository
import com.docuhyphen.app.api.service.subscription.SubscriptionPolicyService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory

@ApplicationScoped
class OrganizationVerificationService @Inject constructor(
    private val organizationRepository: OrganizationRepository,
    private val subscriptionPolicyService: SubscriptionPolicyService,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(OrganizationVerificationService::class.java)
    }

    fun completeVerification(organization: Organization)
    {
        organization.isActive = true
        organization.verificationComplete = true
        organizationRepository.save(organization)

        runCatching { subscriptionPolicyService.ensureOrganizationPolicy(organization) }
            .onFailure { logger.warn("Failed to create subscription record for organization {}", organization.id, it) }
    }
}
