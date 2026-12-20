package com.docuhyphen.app.api.service.organization

import com.docuhyphen.app.api.model.entity.PrincipalGroup
import com.docuhyphen.app.api.repository.organization.PrincipalGroupRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class PrincipalGroupLookupService @Inject constructor(
    private val groupRepository: PrincipalGroupRepository,
) {
    fun findById(groupId: UUID): PrincipalGroup? = groupRepository.findById(groupId)

    fun findByOwnerUser(ownerAppUserId: UUID): List<PrincipalGroup> = groupRepository.findByOwnerUser(ownerAppUserId)
}
