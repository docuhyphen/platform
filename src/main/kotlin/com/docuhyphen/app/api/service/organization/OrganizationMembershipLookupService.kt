package com.docuhyphen.app.api.service.organization

import com.docuhyphen.app.api.model.entity.OrganizationMembership
import com.docuhyphen.app.api.repository.organization.OrganizationMembershipRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class OrganizationMembershipLookupService @Inject constructor(
    private val membershipRepository: OrganizationMembershipRepository,
) {
    fun findActiveByUser(appUserId: UUID): List<OrganizationMembership> =
        membershipRepository.findActiveByUser(appUserId)

    fun findActiveByUserAndOrg(appUserId: UUID, organizationId: UUID): OrganizationMembership? =
        membershipRepository.findActiveByUserAndOrg(appUserId, organizationId)

    fun findActiveMembersOfOrg(organizationId: UUID): List<OrganizationMembership> =
        membershipRepository.findActiveMembersOfOrg(organizationId)

    fun findPrimaryForUser(appUserId: UUID): OrganizationMembership? =
        membershipRepository.findPrimaryForUser(appUserId)
}
