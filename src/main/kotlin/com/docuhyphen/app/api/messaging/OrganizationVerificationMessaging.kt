package com.docuhyphen.app.api.messaging

import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.service.organization.OrganizationVerificationService
import jakarta.enterprise.context.ApplicationScoped
import org.slf4j.LoggerFactory

@ApplicationScoped
class OrganizationVerificationProducer
{
    private val logger = LoggerFactory.getLogger(OrganizationVerificationProducer::class.java)

    fun sendToQueue(organization: Organization)
    {
        logger.info("Sending organization to verification queue: ${organization.registrationNumber}")
    }
}

@ApplicationScoped
class OrganizationVerificationConsumer(
    private val organizationVerificationService: OrganizationVerificationService,
)
{
    private val logger = LoggerFactory.getLogger(OrganizationVerificationConsumer::class.java)

    fun verifyOrganization(organization: Organization)
    {
        logger.info("Received organization for verification: ${organization.registrationNumber}")

        organizationVerificationService.completeVerification(organization)

        logger.info("Organization verification complete: ${organization.registrationNumber}")
    }
}
