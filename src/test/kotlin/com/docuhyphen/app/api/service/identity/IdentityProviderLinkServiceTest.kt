package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.IdentityProviderLink
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import org.junit.jupiter.api.Assertions.assertFalse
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
