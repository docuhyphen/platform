package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.service.identity.IdentityProviderLinkService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class AppUserCredentialService @Inject constructor(
    private val appUserService: AppUserService,
    private val authenticationService: AuthenticationService,
    private val identityProviderLinkService: IdentityProviderLinkService,
    private val userSessionService: UserSessionService,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(AppUserCredentialService::class.java)
    }

    @Transactional
    fun setPassword(appUserId: UUID, newPassword: String)
    {
        val appUser = appUserService.getById(appUserId)
            ?: throw IllegalArgumentException("User was not found")

        val salt = authenticationService.generatePasswordSalt()
        appUser.password = authenticationService.hashPassword(newPassword, salt)
        appUser.passwordSalt = salt
        appUser.isPasswordTemporary = false
        appUser.temporaryPasswordExpiresAt = null
        appUserService.update(appUser)

        if (identityProviderLinkService.ensureInternalLink(appUser))
        {
            logger.info("Created IDP link for user={} provider={}", appUser.id, IdentityProviderType.INTERNAL)
        }
        else
        {
            logger.warn("IDP link already exists for provider={}", IdentityProviderType.INTERNAL)
        }

        authenticationService.deleteAllRefreshTokensForUser(appUser.id, RevocationReasonCode.SECURITY_POLICY)
        userSessionService.revokeAllUserSessions(appUser.id, RevocationReasonCode.SECURITY_POLICY)

        logger.info("Password credential updated for user={}", appUser.id)
    }
}

