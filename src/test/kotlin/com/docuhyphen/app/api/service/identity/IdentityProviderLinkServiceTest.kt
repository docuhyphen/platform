package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.IdentityProviderLink
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.inOrder
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoMoreInteractions
import org.mockito.kotlin.whenever

class IdentityProviderLinkServiceTest
{
    private val repository: IdentityProviderLinkRepository = mock()
    private val service = IdentityProviderLinkService(repository)
    private val account = AppUser().apply { email = "member@process.test" }

    @Test
    fun `password sign-in link is reported as created after the lookup finds none`()
    {
        assertTrue(service.ensureInternalLink(account))

        inOrder(repository) {
            verify(repository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, account.id.toString())
            verify(repository).save(any())
        }
        verifyNoMoreInteractions(repository)
    }

    @Test
    fun `only a different first external provider conflicts with the requested one`()
    {
        whenever(repository.findAllByAppUserId(account.id)).thenReturn(
            listOf(IdentityProviderType.INTERNAL, IdentityProviderType.GOOGLE, IdentityProviderType.MICROSOFT)
                .map { linked -> IdentityProviderLink().apply { provider = linked } },
        )

        assertNull(service.findConflictingExternalLink(account.id, IdentityProviderType.GOOGLE))
        assertEquals(
            IdentityProviderType.GOOGLE,
            service.findConflictingExternalLink(account.id, IdentityProviderType.MICROSOFT)?.provider,
        )
        assertEquals(
            IdentityProviderType.GOOGLE,
            service.findConflictingExternalLink(account.id, IdentityProviderType.INTERNAL)?.provider,
        )
    }

    @Test
    fun `an account without an external provider has no conflict`()
    {
        whenever(repository.findAllByAppUserId(account.id)).thenReturn(
            listOf(IdentityProviderLink().apply { provider = IdentityProviderType.INTERNAL }),
        )

        assertNull(service.findConflictingExternalLink(account.id, IdentityProviderType.GOOGLE))

        verify(repository).findAllByAppUserId(account.id)
        verifyNoMoreInteractions(repository)
    }

    @Test
    fun `existing password sign-in link is reported as kept`()
    {
        whenever(
            repository.findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, account.id.toString())
        ).thenReturn(IdentityProviderLink())

        assertFalse(service.ensureInternalLink(account))

        verify(repository).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, account.id.toString())
        verifyNoMoreInteractions(repository)
    }
}
