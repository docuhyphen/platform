package com.docuhyphen.app.api.service.organization

import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.repository.organization.OrganizationRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class OrganizationLookupService @Inject constructor(
    private val organizationRepository: OrganizationRepository,
) {
    fun findById(organizationId: UUID): Organization? = organizationRepository.findById(organizationId)

    fun findByAppUserIdAndPersonId(appUserId: UUID, personId: UUID): Organization? =
        organizationRepository.findByAppUserIdAndPersonId(appUserId, personId)
}
