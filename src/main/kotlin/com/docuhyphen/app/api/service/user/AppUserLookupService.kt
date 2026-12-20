package com.docuhyphen.app.api.service.user

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.repository.user.AppUserRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class AppUserLookupService @Inject constructor(
    private val appUserRepository: AppUserRepository,
) {
    fun findById(appUserId: UUID): AppUser? = appUserRepository.findById(appUserId)

    fun findByEmail(email: String): AppUser? = appUserRepository.findByEmail(email)

    fun findActiveByEmail(email: String): AppUser? = appUserRepository.findActiveByEmail(email)

    fun findTemporaryByEmail(email: String): AppUser? = appUserRepository.findTemporaryByEmail(email)

    fun findByOrganizationId(organizationId: UUID): List<AppUser> =
        appUserRepository.findByOrganizationId(organizationId)

    fun findIdsWithAvatar(appUserIds: Collection<UUID>): Set<UUID> = appUserRepository.findIdsWithAvatar(appUserIds)
}
