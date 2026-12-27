package com.docuhyphen.app.api.service.subscription

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class PlatformSubscriptionAccountGuard @Inject constructor(
    private val appUserService: AppUserService,
)
{
    fun requireRegisteredIndividualAccount(appUserId: String, ineligibleMessage: String): AppUser
    {
        val id = runCatching { UUID.fromString(appUserId) }
            .getOrElse { throw IllegalArgumentException("Invalid app user ID format") }
        val account = appUserService.getByIdWithPerson(id)
            ?: throw IllegalArgumentException("App user not found")
        require(account.isRegisteredIndividualAccount()) { ineligibleMessage }
        return account
    }
}
