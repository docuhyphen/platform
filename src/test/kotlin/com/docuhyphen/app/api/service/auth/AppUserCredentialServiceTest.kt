package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.IdentityProviderLink
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import com.docuhyphen.app.api.service.identity.IdentityProviderLinkService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.*
import java.sql.Timestamp
import java.time.Instant
import java.util.*

class AppUserCredentialServiceTest
{
    private val appUserService = mock<AppUserService>()
    private val authenticationService = mock<AuthenticationService>()
    private val linkRepository = mock<IdentityProviderLinkRepository>()
    private val userSessionService = mock<UserSessionService>()
    private val service = AppUserCredentialService(
        appUserService,
        authenticationService,
        IdentityProviderLinkService(linkRepository),
        userSessionService,
    )

    @Test
    fun `setting a password adds the password sign-in link between the update and the revocations`()
    {
        val user = storedUser()

        service.setPassword(user.id, NEW_PASSWORD)

        val saved = argumentCaptor<IdentityProviderLink>()
        inOrder(appUserService, linkRepository, authenticationService, userSessionService) {
            verify(appUserService).getById(user.id)
            verify(authenticationService).generatePasswordSalt()
            verify(authenticationService).hashPassword(NEW_PASSWORD, SALT)
            verify(appUserService).update(user)
            verify(linkRepository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
            verify(linkRepository).save(saved.capture())
            verify(authenticationService).deleteAllRefreshTokensForUser(user.id, RevocationReasonCode.SECURITY_POLICY)
            verify(userSessionService).revokeAllUserSessions(user.id, RevocationReasonCode.SECURITY_POLICY)
        }
        verifyNoMoreInteractions(appUserService, linkRepository, authenticationService, userSessionService)
        assertSame(user, saved.firstValue.appUser)
        assertEquals(IdentityProviderType.INTERNAL, saved.firstValue.provider)
        assertEquals(user.id.toString(), saved.firstValue.externalSubjectId)
        assertEquals(user.email, saved.firstValue.externalEmail)
        assertEquals(HASH, user.password)
        assertEquals(SALT, user.passwordSalt)
        assertFalse(user.isPasswordTemporary)
        assertNull(user.temporaryPasswordExpiresAt)
    }

    @Test
    fun `setting a password keeps an existing password sign-in link and still revokes`()
    {
        val user = storedUser()
        val existing = IdentityProviderLink().apply {
            appUser = user
            provider = IdentityProviderType.INTERNAL
            externalSubjectId = user.id.toString()
            externalEmail = "earlier@example.com"
        }
        whenever(
            linkRepository.findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
        ).thenReturn(existing)

        service.setPassword(user.id, NEW_PASSWORD)

        inOrder(appUserService, linkRepository, authenticationService, userSessionService) {
            verify(appUserService).update(user)
            verify(linkRepository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, user.id.toString())
            verify(authenticationService).deleteAllRefreshTokensForUser(user.id, RevocationReasonCode.SECURITY_POLICY)
            verify(userSessionService).revokeAllUserSessions(user.id, RevocationReasonCode.SECURITY_POLICY)
        }
        verifyNoMoreInteractions(linkRepository)
        assertEquals("earlier@example.com", existing.externalEmail)
    }

    @Test
    fun `a failed password sign-in link stops before the revocations`()
    {
        val user = storedUser()
        whenever(linkRepository.save(any())).thenThrow(RuntimeException("Synthetic link failure"))

        val exception = assertThrows<RuntimeException> { service.setPassword(user.id, NEW_PASSWORD) }

        assertEquals("Synthetic link failure", exception.message)
        verify(appUserService).update(user)
        verify(authenticationService, never()).deleteAllRefreshTokensForUser(any(), any())
        verifyNoInteractions(userSessionService)
    }

    @Test
    fun `an unknown account is refused before any change`()
    {
        val unknownId = UUID.randomUUID()

        val exception = assertThrows<IllegalArgumentException> { service.setPassword(unknownId, NEW_PASSWORD) }

        assertEquals("User was not found", exception.message)
        verify(appUserService).getById(unknownId)
        verifyNoMoreInteractions(appUserService)
        verifyNoInteractions(authenticationService, linkRepository, userSessionService)
    }

    private fun storedUser(): AppUser
    {
        val user = AppUser().apply {
            id = UUID.randomUUID()
            email = "member@process.test"
            isActive = true
            isPasswordTemporary = true
            temporaryPasswordExpiresAt = Timestamp.from(Instant.now())
        }
        whenever(appUserService.getById(user.id)).thenReturn(user)
        whenever(authenticationService.generatePasswordSalt()).thenReturn(SALT)
        whenever(authenticationService.hashPassword(NEW_PASSWORD, SALT)).thenReturn(HASH)
        return user
    }

    private companion object
    {
        const val NEW_PASSWORD = "Synthetic-Passw0rd!"
        const val SALT = "synthetic-salt"
        const val HASH = "synthetic-password-hash"
    }
}
