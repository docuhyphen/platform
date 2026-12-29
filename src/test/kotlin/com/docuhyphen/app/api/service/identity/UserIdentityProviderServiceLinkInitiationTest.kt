package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.SignedOAuthState
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.AuthToken
import com.docuhyphen.app.api.model.entity.IdentityProviderLink
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import com.docuhyphen.app.api.service.auth.AppUserCredentialService
import com.docuhyphen.app.api.service.auth.AuthenticationService
import com.docuhyphen.app.api.service.auth.ExternalProviderAlreadyLinkedException
import com.docuhyphen.app.api.service.auth.OAuthRedirectUriResolver
import com.docuhyphen.app.api.service.auth.OAuthStateService
import com.docuhyphen.app.api.service.auth.OAuthUserLinkingService
import com.docuhyphen.app.api.service.auth.StepUpAuthService
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderRegistry
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderStrategy
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.notification.AppAdminNotificationService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.any
import org.mockito.kotlin.anyOrNull
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.whenever
import java.util.*

class UserIdentityProviderServiceLinkInitiationTest
{
    private val account = AppUser().apply {
        id = UUID.randomUUID()
        email = "member@process.test"
    }
    private val linkRepository = mock<IdentityProviderLinkRepository>()
    private val providerStrategy = mock<IdentityProviderStrategy>()
    private val providerRegistry = mock<IdentityProviderRegistry>()
    private val redirectUriResolver = mock<OAuthRedirectUriResolver>()
    private val organizationIdentityPolicyService = mock<OrganizationIdentityPolicyService>()
    private val oauthStateService = mock<OAuthStateService>()
    private val authTokenContext = AuthTokenContext().apply {
        authToken = AuthToken().apply { appUser = account }
    }
    private val identityProviderLinkService = IdentityProviderLinkService(linkRepository)
    private val service = UserIdentityProviderService(
        authTokenContext,
        OAuthUserLinkingService(
            mock<AppUserService>(),
            identityProviderLinkService,
            mock<OrganizationMembershipService>(),
            mock<AppAdminNotificationService>(),
        ),
        identityProviderLinkService,
        providerRegistry,
        mock<AuthenticationService>(),
        mock<ConfigurationService>(),
        oauthStateService,
        organizationIdentityPolicyService,
        mock<OrganizationIdpRuntimeCredentialService>(),
        mock<StepUpAuthService>(),
        mock<AppUserCredentialService>(),
        redirectUriResolver,
    )

    @Test
    fun `a second external provider is refused before any authorization request is prepared`()
    {
        linked(IdentityProviderType.MICROSOFT)

        assertRefused("google", "Already linked to Microsoft. Unlink it first.")
    }

    @Test
    fun `the first external provider decides and a password sign-in link is ignored`()
    {
        linked(IdentityProviderType.INTERNAL, IdentityProviderType.GOOGLE, IdentityProviderType.MICROSOFT)

        assertRefused("microsoft", "Already linked to Google. Unlink it first.")
    }

    @Test
    fun `the password sign-in provider cannot be requested while an external provider is linked`()
    {
        linked(IdentityProviderType.GOOGLE)

        assertRefused("internal", "Already linked to Google. Unlink it first.")
    }

    @Test
    fun `the linked provider or an account without one reaches the provider authorization request`()
    {
        whenever(providerRegistry.getProvider(IdentityProviderType.GOOGLE)).thenReturn(providerStrategy)
        whenever(redirectUriResolver.resolve(IdentityProviderType.GOOGLE)).thenReturn("https://process.test/callback")
        whenever(
            oauthStateService.createSignedState(
                any(), any(), anyOrNull(), anyOrNull(), anyOrNull(), anyOrNull(), anyOrNull(), anyOrNull(),
            )
        ).thenReturn(SignedOAuthState("state-token", "state-nonce", "code-challenge"))
        whenever(
            providerStrategy.buildAuthorizationUrl(anyOrNull(), anyOrNull(), any(), anyOrNull(), anyOrNull(), anyOrNull())
        ).thenReturn("https://process.test/authorize")

        linked(IdentityProviderType.GOOGLE, IdentityProviderType.MICROSOFT)
        assertEquals("https://process.test/authorize", service.initiateLinking("google"))

        linked(IdentityProviderType.INTERNAL)
        assertEquals("https://process.test/authorize", service.initiateLinking("google"))

        linked()
        assertEquals("https://process.test/authorize", service.initiateLinking("google"))
    }

    @Test
    fun `a missing provider is refused without reading linked providers`()
    {
        val exception = assertThrows<IdentityProviderRequestException> { service.initiateLinking(" ") }

        assertEquals("Provider is required", exception.message)
        verifyNoInteractions(linkRepository, providerRegistry)
    }

    private fun assertRefused(providerName: String, message: String)
    {
        val exception = assertThrows<ExternalProviderAlreadyLinkedException> { service.initiateLinking(providerName) }

        assertEquals(message, exception.message)
        verify(providerRegistry).getProvider(IdentityProviderType.valueOf(providerName.uppercase()))
        verifyNoInteractions(redirectUriResolver, organizationIdentityPolicyService, oauthStateService)
    }

    private fun linked(vararg providers: IdentityProviderType)
    {
        whenever(linkRepository.findAllByAppUserId(account.id)).thenReturn(
            providers.map { linkedProvider -> IdentityProviderLink().apply { provider = linkedProvider } },
        )
    }
}
