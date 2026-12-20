package com.docuhyphen.app.api.service.user

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.repository.user.AppUserRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class AppUserRecordService @Inject constructor(
    private val appUserRepository: AppUserRepository,
) {
    fun create(appUser: AppUser): AppUser = appUserRepository.save(appUser)

    fun update(appUser: AppUser): AppUser = appUserRepository.update(appUser)
}
