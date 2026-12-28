package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.exception.InactiveAccountException
import com.docuhyphen.app.api.model.auth.idp.OAuthUserInfo
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import com.docuhyphen.app.api.service.identity.IdentityProviderLinkService
import com.docuhyphen.app.api.service.notification.AppAdminNotificationService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.*
import java.util.*

class OAuthUserLinkingServiceTest
{
    private val appUserService = mock<AppUserService>()
    private val linkRepository = mock<IdentityProviderLinkRepository>()
    private val authenticationService = mock<AuthenticationService>()
    private val membershipService = mock<OrganizationMembershipService>()
    private val appAdminNotificationService = mock<AppAdminNotificationService>()
    private val service = OAuthUserLinkingService(
        appUserService,
        IdentityProviderLinkService(linkRepository),
        authenticationService,
        membershipService,
        appAdminNotificationService,
    )

    @Test
    fun `existing link cannot create a session for an inactive user`()
    {
        val user = user(active = false)
        val link = IdentityProviderLink().apply {
            appUser = user
            provider = IdentityProviderType.GOOGLE
            externalSubjectId = "subject-1"
            externalEmail = user.email
        }
        whenever(
            linkRepository.findByProviderAndExternalSubjectId(IdentityProviderType.GOOGLE, "subject-1")
        ).thenReturn(link)

        assertThrows<InactiveAccountException> {
            service.linkOrCreateUser(IdentityProviderType.GOOGLE, userInfo())
        }
    }

    @Test
    fun `new OAuth user only receives organization membership from trusted configuration`()
    {
        val organization = Organization().apply {
            id = UUID.randomUUID()
            name = "Example"
        }
        val savedUser = user(active = true)
        whenever(linkRepository.findByProviderAndExternalSubjectId(any(), any())).thenReturn(null)
        whenever(appUserService.findByEmail("user@example.com")).thenReturn(null)
        whenever(appUserService.create(any())).thenReturn(savedUser)

        val result = service.linkOrCreateUser(
            IdentityProviderType.GOOGLE,
            userInfo(),
            trustedOrganization = organization,
        )

        assertEquals(savedUser.id, result.appUser.id)
        verify(membershipService).assignOrgRole(
            appUserId = savedUser.id,
            organizationId = organization.id,
            role = OrganizationRoleName.ORG_MEMBER,
            isPrimary = true,
        )
        verify(appAdminNotificationService).notifyNewUserRegistration(
            savedUser.email,
            IdentityProviderType.GOOGLE.displayName,
        )
    }

    @Test
    fun `platform OAuth user does not receive domain-derived organization membership`()
    {
        val savedUser = user(active = true)
        whenever(linkRepository.findByProviderAndExternalSubjectId(any(), any())).thenReturn(null)
        whenever(appUserService.findByEmail("user@example.com")).thenReturn(null)
        whenever(appUserService.create(any())).thenReturn(savedUser)

        service.linkOrCreateUser(IdentityProviderType.GOOGLE, userInfo())

        verify(membershipService, never()).assignOrgRole(any(), any(), any(), any(), anyOrNull())
    }

    @Test
    fun `an unverified provider email cannot provision a new account`()
    {
        whenever(linkRepository.findByProviderAndExternalSubjectId(any(), any())).thenReturn(null)
        whenever(appUserService.findByEmail("user@example.com")).thenReturn(null)

        val exception = assertThrows<UnverifiedExternalEmailException> {
            service.linkOrCreateUser(IdentityProviderType.GOOGLE, userInfo(emailVerified = false))
        }

        assertTrue(exception.message!!.contains("link Google from your profile"))
        verify(appUserService, never()).create(any())
    }

    @Test
    fun `external provider conflict uses display names`()
    {
        val existingUser = user(active = true)
        val microsoftLink = IdentityProviderLink().apply {
            appUser = existingUser
            provider = IdentityProviderType.MICROSOFT
            externalSubjectId = "microsoft-subject"
            externalEmail = existingUser.email
        }
        whenever(linkRepository.findByProviderAndExternalSubjectId(any(), any())).thenReturn(null)
        whenever(linkRepository.findAllByAppUserId(existingUser.id)).thenReturn(listOf(microsoftLink))
        whenever(appUserService.findByEmail("user@example.com")).thenReturn(existingUser)

        val exception = assertThrows<ExternalProviderAlreadyLinkedException> {
            service.linkOrCreateUser(IdentityProviderType.GOOGLE, userInfo())
        }

        assertEquals(
            "User already has Microsoft linked. Unlink it first before linking Google.",
            exception.message,
        )
    }

    @Test
    fun `an unverified provider email still reaches password confirmation for an existing account`()
    {
        val existingUser = user(active = true)
        whenever(linkRepository.findByProviderAndExternalSubjectId(any(), any())).thenReturn(null)
        whenever(linkRepository.findAllByAppUserId(existingUser.id)).thenReturn(emptyList())
        whenever(appUserService.findByEmail("user@example.com")).thenReturn(existingUser)
        whenever(authenticationService.generateLinkToken(any(), any(), any())).thenReturn("link-token")

        val result = service.linkOrCreateUser(
            IdentityProviderType.GOOGLE,
            userInfo(emailVerified = false),
        )

        assertTrue(result.requiresLinkConfirmation)
        verify(appUserService, never()).create(any())
    }

    @Test
    fun `password sign-in link is created once and keyed by the account`()
    {
        val user = user(active = true)

        service.ensureInternalLink(user)

        val saved = argumentCaptor<IdentityProviderLink>()
        verify(linkRepository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
        verify(linkRepository).save(saved.capture())
        verifyNoMoreInteractions(linkRepository)
        assertSame(user, saved.firstValue.appUser)
        assertEquals(IdentityProviderType.INTERNAL, saved.firstValue.provider)
        assertEquals(user.id.toString(), saved.firstValue.externalSubjectId)
        assertEquals(user.email, saved.firstValue.externalEmail)
    }

    @Test
    fun `existing password sign-in link is kept`()
    {
        val user = user(active = true)
        val existing = IdentityProviderLink().apply {
            appUser = user
            provider = IdentityProviderType.INTERNAL
            externalSubjectId = user.id.toString()
            externalEmail = "earlier@example.com"
        }
        whenever(
            linkRepository.findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
        ).thenReturn(existing)

        service.ensureInternalLink(user)

        verify(linkRepository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
        verifyNoMoreInteractions(linkRepository)
        assertEquals("earlier@example.com", existing.externalEmail)
    }

    @Test
    fun `unlinking an external provider adds the password sign-in link before the removal`()
    {
        val user = passwordUser()
        whenever(linkRepository.findAllByAppUserId(user.id)).thenReturn(externalLinks(user))

        service.unlinkProvider(user.id, IdentityProviderType.GOOGLE, user)

        val saved = argumentCaptor<IdentityProviderLink>()
        inOrder(linkRepository) {
            verify(linkRepository).findAllByAppUserId(user.id)
            verify(linkRepository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
            verify(linkRepository).save(saved.capture())
            verify(linkRepository).deleteByProviderAndAppUserId(IdentityProviderType.GOOGLE, user.id)
        }
        verifyNoMoreInteractions(linkRepository)
        verifyNoInteractions(appUserService)
        assertSame(user, saved.firstValue.appUser)
        assertEquals(IdentityProviderType.INTERNAL, saved.firstValue.provider)
        assertEquals(user.id.toString(), saved.firstValue.externalSubjectId)
        assertEquals(user.email, saved.firstValue.externalEmail)
    }

    @Test
    fun `unlinking an external provider keeps a password sign-in link found by the account key`()
    {
        val user = passwordUser()
        val existing = IdentityProviderLink().apply {
            appUser = user
            provider = IdentityProviderType.INTERNAL
            externalSubjectId = user.id.toString()
            externalEmail = "earlier@example.com"
        }
        whenever(linkRepository.findAllByAppUserId(user.id)).thenReturn(externalLinks(user))
        whenever(
            linkRepository.findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
        ).thenReturn(existing)

        service.unlinkProvider(user.id, IdentityProviderType.MICROSOFT, user)

        inOrder(linkRepository) {
            verify(linkRepository).findAllByAppUserId(user.id)
            verify(linkRepository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
            verify(linkRepository).deleteByProviderAndAppUserId(IdentityProviderType.MICROSOFT, user.id)
        }
        verifyNoMoreInteractions(linkRepository)
        assertEquals("earlier@example.com", existing.externalEmail)
    }

    @Test
    fun `unlinking an external provider adds no password sign-in link when the account already has one`()
    {
        val user = passwordUser()
        val internal = IdentityProviderLink().apply {
            appUser = user
            provider = IdentityProviderType.INTERNAL
            externalSubjectId = user.id.toString()
            externalEmail = user.email
        }
        whenever(linkRepository.findAllByAppUserId(user.id)).thenReturn(listOf(externalLinks(user).first(), internal))

        service.unlinkProvider(user.id, IdentityProviderType.GOOGLE, user)

        verify(linkRepository).findAllByAppUserId(user.id)
        verify(linkRepository).deleteByProviderAndAppUserId(IdentityProviderType.GOOGLE, user.id)
        verifyNoMoreInteractions(linkRepository)
    }

    @Test
    fun `a failed password sign-in link stops the unlink before the removal`()
    {
        val user = passwordUser()
        whenever(linkRepository.findAllByAppUserId(user.id)).thenReturn(externalLinks(user))
        whenever(linkRepository.save(any())).thenThrow(RuntimeException("Synthetic link failure"))

        val exception = assertThrows<RuntimeException> {
            service.unlinkProvider(user.id, IdentityProviderType.GOOGLE, user)
        }

        assertEquals("Synthetic link failure", exception.message)
        verify(linkRepository, never()).deleteByProviderAndAppUserId(any(), any())
        verifyNoInteractions(appUserService)
    }

    @Test
    fun `unlink refusals write no password sign-in link`()
    {
        val user = passwordUser()
        whenever(linkRepository.findAllByAppUserId(user.id)).thenReturn(externalLinks(user).take(1))

        val last = assertThrows<IllegalStateException> {
            service.unlinkProvider(user.id, IdentityProviderType.GOOGLE, user)
        }

        assertEquals("Cannot unlink the last identity provider", last.message)

        val noPassword = user(active = true)
        whenever(linkRepository.findAllByAppUserId(noPassword.id)).thenReturn(externalLinks(noPassword))

        val setup = assertThrows<IllegalStateException> {
            service.unlinkProvider(noPassword.id, IdentityProviderType.GOOGLE, noPassword)
        }

        assertEquals(
            "Set up a password via /auth/identity-providers/internal/password-setup before unlinking your external provider.",
            setup.message,
        )
        verify(linkRepository).findAllByAppUserId(user.id)
        verify(linkRepository).findAllByAppUserId(noPassword.id)
        verifyNoMoreInteractions(linkRepository)
        verifyNoInteractions(appUserService)
    }

    private fun passwordUser(): AppUser = user(active = true).apply {
        password = "synthetic-password-hash"
        passwordSalt = "synthetic-salt"
    }

    private fun externalLinks(user: AppUser): List<IdentityProviderLink> =
        listOf(IdentityProviderType.GOOGLE, IdentityProviderType.MICROSOFT).map { linked ->
            IdentityProviderLink().apply {
                appUser = user
                provider = linked
                externalSubjectId = "${linked.name.lowercase()}-subject"
                externalEmail = user.email
            }
        }

    private fun user(active: Boolean): AppUser = AppUser().apply {
        id = UUID.randomUUID()
        email = "user@example.com"
        isActive = active
    }

    private fun userInfo(emailVerified: Boolean = true): OAuthUserInfo = OAuthUserInfo(
        email = "user@example.com",
        subjectId = "subject-1",
        firstName = null,
        lastName = null,
        emailVerified = emailVerified,
    )
}
