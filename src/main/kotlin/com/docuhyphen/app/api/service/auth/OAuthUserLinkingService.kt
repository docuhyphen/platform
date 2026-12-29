package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.exception.InactiveAccountException
import com.docuhyphen.app.api.exception.SignUpRequiredException
import com.docuhyphen.app.api.extension.maskEmailForLogs
import com.docuhyphen.app.api.model.auth.LinkOrCreateResult
import com.docuhyphen.app.api.model.auth.SignInEligibility
import com.docuhyphen.app.api.model.auth.idp.OAuthUserInfo
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.service.identity.IdentityProviderLinkService
import com.docuhyphen.app.api.service.notification.AppAdminNotificationService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.RequestScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import org.slf4j.LoggerFactory
import java.util.*

@RequestScoped
class OAuthUserLinkingService @Inject constructor(
    private val appUserService: AppUserService,
    private val identityProviderLinkService: IdentityProviderLinkService,
    private val organizationMembershipService: OrganizationMembershipService,
    private val appAdminNotificationService: AppAdminNotificationService,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(OAuthUserLinkingService::class.java)
    }

    @Transactional
    fun linkOrCreateUser(
        provider: IdentityProviderType,
        userInfo: OAuthUserInfo,
        trustedOrganization: Organization? = null,
        fromOrganizationDirectory: Boolean = false,
    ): LinkOrCreateResult
    {
        var existingLink = identityProviderLinkService.findByProviderAndExternalSubjectId(
            provider, userInfo.subjectId
        )

        if (existingLink == null && !userInfo.legacySubjectId.isNullOrBlank())
        {
            existingLink = identityProviderLinkService.findByProviderAndExternalSubjectId(
                provider,
                userInfo.legacySubjectId,
            )
            if (existingLink != null)
            {
                existingLink.externalSubjectId = userInfo.subjectId
                identityProviderLinkService.update(existingLink)
            }
        }

        if (existingLink != null)
        {
            logger.info("Found existing IDP link for provider={}", provider)
            val linkedUser = existingLink.appUser!!
            requireSignInEligible(linkedUser)
            return LinkOrCreateResult(appUser = linkedUser, isNewUser = false)
        }

        val existingUser = appUserService.findByEmail(userInfo.email.lowercase())

        if (existingUser != null)
        {
            requireSignInEligible(existingUser)
            val conflictingLink = identityProviderLinkService.findConflictingExternalLink(existingUser.id, provider)

            if (conflictingLink != null)
            {
                throw ExternalProviderAlreadyLinkedException(
                    "User already has ${conflictingLink.provider.displayName} linked. " +
                            "Unlink it first before linking ${provider.displayName}."
                )
            }

            val organizationProvesOwnership = trustedOrganization != null &&
                    fromOrganizationDirectory &&
                    userInfo.emailVerified &&
                    organizationMembershipService.isMember(existingUser.id, trustedOrganization.id)

            if (!organizationProvesOwnership || identityProviderLinkService.hasExternalLink(existingUser.id))
            {
                logger.info(
                    "AppUser exists for email={}, sign-in is required before linking",
                    userInfo.email.maskEmailForLogs(),
                )
                throw ExistingAccountNotLinkedException(
                    "Sign in to the existing account before linking ${provider.displayName}."
                )
            }

            createLink(existingUser, provider, userInfo.subjectId, userInfo.email)
            return LinkOrCreateResult(appUser = existingUser, isNewUser = false, linkedExistingAccount = true)
        }

        if (!userInfo.emailVerified)
        {
            logger.warn(
                "Refusing to provision an account from an unverified {} email={}",
                provider,
                userInfo.email.maskEmailForLogs(),
            )
            throw UnverifiedExternalEmailException(
                "Your identity provider did not confirm ownership of this email address. " +
                        "Sign up with this email first, then link ${provider.displayName} from your profile."
            )
        }

        logger.info("Creating new AppUser for OAuth email={}", userInfo.email.maskEmailForLogs())

        val newUser = AppUser().apply {
            this.email = userInfo.email.lowercase()
            this.password = null
            this.passwordSalt = null
            this.emailVerificationComplete = true
        }

        if (userInfo.firstName != null || userInfo.lastName != null)
        {
            val person = com.docuhyphen.app.api.model.entity.Person().apply {
                this.firstName = userInfo.firstName ?: ""
                this.lastName = userInfo.lastName ?: ""
            }
            newUser.person = person
        }

        val savedUser = appUserService.create(newUser)

        trustedOrganization?.let { organization ->
            organizationMembershipService.assignOrgRole(
                appUserId = savedUser.id,
                organizationId = organization.id,
                role = OrganizationRoleName.ORG_MEMBER,
                isPrimary = true,
            )
        }

        val link = IdentityProviderLink().apply {
            this.appUser = savedUser
            this.provider = provider
            this.externalSubjectId = userInfo.subjectId
            this.externalEmail = userInfo.email
        }
        identityProviderLinkService.create(link)

        runCatching {
            appAdminNotificationService.notifyNewUserRegistration(
                email = savedUser.email,
                registrationMethod = provider.displayName,
            )
        }.onFailure {
            logger.warn(
                "Failed to notify an App Administrator about OAuth user {}",
                savedUser.email.maskEmailForLogs(),
                it,
            )
        }

        return LinkOrCreateResult(appUser = savedUser, isNewUser = true)
    }

    @Transactional
    fun createLink(appUser: AppUser, provider: IdentityProviderType, externalSubjectId: String, externalEmail: String)
    {
        val existingLink =
            identityProviderLinkService.findByProviderAndExternalSubjectId(provider, externalSubjectId)
        if (existingLink != null)
        {
            logger.warn("IDP link already exists for provider={}", provider)
            return
        }

        if (provider != IdentityProviderType.INTERNAL)
        {
            val conflictingLink = identityProviderLinkService.findConflictingExternalLink(appUser.id, provider)

            if (conflictingLink != null)
            {
                throw ExternalProviderAlreadyLinkedException(
                    "User already has ${conflictingLink.provider.displayName} linked. " +
                            "Unlink it first before linking ${provider.displayName}."
                )
            }
        }

        val link = IdentityProviderLink().apply {
            this.appUser = appUser
            this.provider = provider
            this.externalSubjectId = externalSubjectId
            this.externalEmail = externalEmail
        }
        identityProviderLinkService.create(link)

        logger.info("Created IDP link for user={} provider={}", appUser.id, provider)
    }

    fun getLinksForUser(userId: UUID): List<IdentityProviderLink>
    {
        return identityProviderLinkService.findAllByAppUserId(userId)
    }

    @Transactional
    fun ensureInternalLink(appUser: AppUser)
    {
        if (identityProviderLinkService.ensureInternalLink(appUser))
        {
            logger.info("Backfilled INTERNAL IDP link for existing user={}", appUser.id)
        }
    }

    @Transactional
    fun unlinkProvider(userId: UUID, provider: IdentityProviderType, appUser: AppUser)
    {
        val links = identityProviderLinkService.findAllByAppUserId(userId)

        if (links.size <= 1)
        {
            throw IllegalStateException("Cannot unlink the last identity provider")
        }

        if (provider != IdentityProviderType.INTERNAL)
        {
            val hasInternal = links.any { it.provider == IdentityProviderType.INTERNAL }

            if (!hasInternal && appUser.password.isNullOrBlank())
            {
                throw IllegalStateException(
                    "Set up a password via /auth/identity-providers/internal/password-setup before unlinking your external provider."
                )
            }

            if (!hasInternal && !appUser.password.isNullOrBlank())
            {
                if (identityProviderLinkService.ensureInternalLink(appUser))
                {
                    logger.info("Created IDP link for user={} provider={}", appUser.id, IdentityProviderType.INTERNAL)
                }
                else
                {
                    logger.warn("IDP link already exists for provider={}", IdentityProviderType.INTERNAL)
                }
            }
        }

        identityProviderLinkService.deleteByProviderAndAppUserId(provider, userId)

        if (provider == IdentityProviderType.INTERNAL)
        {
            appUser.password = null
            appUser.passwordSalt = null
            appUserService.update(appUser)
        }

        logger.info("Unlinked provider={} for user={}", provider, userId)
    }

    private fun requireSignInEligible(appUser: AppUser)
    {
        when (appUser.signInEligibility())
        {
            SignInEligibility.SIGN_UP_REQUIRED -> throw SignUpRequiredException()
            SignInEligibility.INACTIVE -> throw InactiveAccountException()
            SignInEligibility.ELIGIBLE -> Unit
        }
    }
}

class ExternalProviderAlreadyLinkedException(message: String) : RuntimeException(message)

class ExistingAccountNotLinkedException(message: String) : RuntimeException(message)

class UnverifiedExternalEmailException(message: String) : RuntimeException(message)
