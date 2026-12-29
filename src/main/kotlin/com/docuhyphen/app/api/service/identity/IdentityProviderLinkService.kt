package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.IdentityProviderLink
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class IdentityProviderLinkService @Inject constructor(
    private val identityProviderLinkRepository: IdentityProviderLinkRepository,
) {
    fun findByProviderAndExternalSubjectId(provider: IdentityProviderType, subjectId: String): IdentityProviderLink? =
        identityProviderLinkRepository.findByProviderAndExternalSubjectId(provider, subjectId)

    fun findAllByAppUserId(appUserId: UUID): List<IdentityProviderLink> =
        identityProviderLinkRepository.findAllByAppUserId(appUserId)

    fun hasExternalLink(appUserId: UUID): Boolean =
        findAllByAppUserId(appUserId).any { it.provider != IdentityProviderType.INTERNAL }

    fun findConflictingExternalLink(appUserId: UUID, provider: IdentityProviderType): IdentityProviderLink? =
        findAllByAppUserId(appUserId)
            .firstOrNull { it.provider != IdentityProviderType.INTERNAL }
            ?.takeIf { it.provider != provider }

    fun create(link: IdentityProviderLink): IdentityProviderLink = identityProviderLinkRepository.save(link)

    fun update(link: IdentityProviderLink): IdentityProviderLink = identityProviderLinkRepository.update(link)

    fun ensureInternalLink(appUser: AppUser): Boolean
    {
        if (findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, appUser.id.toString()) != null)
        {
            return false
        }

        create(
            IdentityProviderLink().apply {
                this.appUser = appUser
                this.provider = IdentityProviderType.INTERNAL
                this.externalSubjectId = appUser.id.toString()
                this.externalEmail = appUser.email
            }
        )
        return true
    }

    fun deleteByProviderAndAppUserId(provider: IdentityProviderType, appUserId: UUID)
    {
        identityProviderLinkRepository.deleteByProviderAndAppUserId(provider, appUserId)
    }
}
