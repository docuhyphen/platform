package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.model.auth.TokenTriple
import com.docuhyphen.app.api.model.auth.idp.OAuthTokenResponse
import com.docuhyphen.app.api.model.auth.idp.OAuthUserInfo
import com.docuhyphen.app.api.model.auth.idp.RuntimeIdpCredentials
import com.docuhyphen.app.api.model.auth.VerifiedOAuthState
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.entity.OrganizationIdentityProviderConfig
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityDomainRepository
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityProviderConfigRepository
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderRegistry
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderStrategy
import com.docuhyphen.app.api.service.auth.idp.MicrosoftIdentityProvider
import com.docuhyphen.app.api.service.auth.idp.OidcHttpClient
import com.docuhyphen.app.api.service.auth.idp.OidcJwksService
import com.docuhyphen.app.api.service.auth.idp.OidcTokenValidator
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.identity.IdentityProviderLinkService
import com.docuhyphen.app.api.service.identity.IdentityProviderNotAllowedException
import com.docuhyphen.app.api.service.identity.OrganizationIdentityPolicyService
import com.docuhyphen.app.api.service.identity.OrganizationIdpRuntimeCredentialService
import com.docuhyphen.app.api.service.notification.AppAdminNotificationService
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.organization.OrganizationMembershipService
import com.docuhyphen.app.api.service.organization.OrganizationSeatGuard
import com.docuhyphen.app.api.service.security.SecurityIncidentService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.ws.rs.core.NewCookie
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.*
import java.time.Instant
import java.util.*

class OAuthCallbackServiceAutomaticLinkTest
{
    private val appUserService = mock<AppUserService>()
    private val linkRepository = mock<IdentityProviderLinkRepository>()
    private val configurationRepository = mock<OrganizationIdentityProviderConfigRepository>()
    private val domainRepository = mock<OrganizationIdentityDomainRepository>()
    private val runtimeCredentialService = mock<OrganizationIdpRuntimeCredentialService>()
    private val provider = mock<IdentityProviderStrategy>()
    private val identityProviderRegistry = mock<IdentityProviderRegistry>()
    private val tokenIssuanceService = mock<TokenIssuanceService>()
    private val configurationService = mock<ConfigurationService>()
    private val oauthStateService = mock<OAuthStateService>()
    private val oauthTokenHandoffService = mock<OAuthTokenHandoffService>()
    private val redirectUriResolver = mock<OAuthRedirectUriResolver>()
    private val membershipService = mock<OrganizationMembershipService>()
    private val service = OAuthCallbackService(
        identityProviderRegistry,
        OAuthUserLinkingService(
            appUserService,
            IdentityProviderLinkService(linkRepository),
            membershipService,
            mock<AppAdminNotificationService>(),
        ),
        tokenIssuanceService,
        appUserService,
        configurationService,
        oauthStateService,
        mock<AuthAuditService>(),
        mock<AuthRateLimitService>(),
        mock<SecurityIncidentService>(),
        OrganizationIdentityPolicyService(
            mock<OrganizationLookupService>(),
            mock<OrganizationSeatGuard>(),
            configurationRepository,
            domainRepository,
        ),
        runtimeCredentialService,
        mock<StepUpAuthService>(),
        oauthTokenHandoffService,
        redirectUriResolver,
    )

    private val domainOwner = Organization().apply { id = UUID.randomUUID() }
    private val otherOrganization = Organization().apply { id = UUID.randomUUID() }

    @Test
    fun `the organization's own connection links the account and signs it in`()
    {
        val own = connection(domainOwner, IdentityProviderType.GOOGLE, "process.test")
        prepareAccountAndDomain(own)
        prepareGoogleSignIn(own)

        assertEquals("https://app.process.test/oauth/callback?code=handoff", signIn("google"))
        verify(linkRepository).save(any())
    }

    @Test
    fun `another organization's connection cannot link the account`()
    {
        val own = connection(domainOwner, IdentityProviderType.GOOGLE, "process.test")
        val other = connection(otherOrganization, IdentityProviderType.GOOGLE, "other.test")
        prepareAccountAndDomain(own)
        prepareGoogleSignIn(other)

        assertThrows<IdentityProviderNotAllowedException> { signIn("google") }

        verify(linkRepository, never()).save(any())
        verifyNoInteractions(tokenIssuanceService)
    }

    @Test
    fun `another organization's connection cannot link when the domain owner has no connection`()
    {
        val other = connection(otherOrganization, IdentityProviderType.GOOGLE, "other.test")
        prepareAccountAndDomain(null)
        prepareGoogleSignIn(other)

        assertEquals(LINK_REQUIRED, signIn("google"))
        verify(linkRepository, never()).save(any())
        verifyNoInteractions(tokenIssuanceService)
    }

    @Test
    fun `Microsoft links only when the token confirms the email, also when confirmation is not required to sign in`()
    {
        val own = connection(domainOwner, IdentityProviderType.MICROSOFT, "tenant-1")
        prepareAccountAndDomain(own)
        prepareState(IdentityProviderType.MICROSOFT, own)
        whenever(configurationService.isMicrosoftEmailDomainOwnerVerifiedRequired()).thenReturn(false)
        whenever(configurationService.getOidcRequiredClaimsMicrosoft()).thenReturn(setOf("sub", "oid", "tid"))
        whenever(runtimeCredentialService.resolve(IdentityProviderType.MICROSOFT, own.id))
            .thenReturn(RuntimeIdpCredentials("microsoft-client", "secret", tenantId = "tenant-1"))
        val microsoft = MicrosoftIdentityProvider(
            configurationService,
            mock<OidcJwksService>(),
            OidcTokenValidator(configurationService),
            mock<OidcHttpClient>(),
        )
        var emailClaims = ""
        whenever(provider.validateIdToken(any(), any(), anyOrNull())).thenAnswer {
            microsoft.validateIdToken(microsoftToken(emailClaims), "state-nonce", it.getArgument(2))
        }

        listOf("", ""","xms_edov":false""").forEach { claims ->
            emailClaims = claims
            assertEquals(LINK_REQUIRED, signIn("microsoft"), claims)
        }
        verify(linkRepository, never()).save(any())

        emailClaims = ""","xms_edov":true"""
        assertEquals("https://app.process.test/oauth/callback?code=handoff", signIn("microsoft"))
        verify(linkRepository).save(any())
    }

    private fun signIn(providerName: String): String =
        service.handleCallback(providerName, "code", "state", "request-1", "192.0.2.40", null).location.toString()

    private fun connection(
        organization: Organization,
        providerType: IdentityProviderType,
        directory: String,
    ): OrganizationIdentityProviderConfig
    {
        val connection = OrganizationIdentityProviderConfig().apply {
            id = UUID.randomUUID()
            this.organization = organization
            provider = providerType.name
            tenantId = directory
            isActive = true
        }
        whenever(configurationRepository.findById(connection.id)).thenReturn(connection)
        return connection
    }

    private fun prepareAccountAndDomain(ownConnection: OrganizationIdentityProviderConfig?)
    {
        val account = AppUser().apply {
            id = UUID.randomUUID()
            email = "member@process.test"
            isActive = true
        }
        whenever(appUserService.findByEmail("member@process.test")).thenReturn(account)
        whenever(membershipService.isMember(account.id, domainOwner.id)).thenReturn(true)
        whenever(domainRepository.findVerifiedOrganizationByDomain("process.test")).thenReturn(domainOwner)
        whenever(configurationRepository.findActiveByOrganizationId(domainOwner.id))
            .thenReturn(listOfNotNull(ownConnection))
        val cookie = mock<NewCookie>()
        whenever(tokenIssuanceService.issueTokenTriple(any(), anyOrNull(), anyOrNull()))
            .thenReturn(TokenTriple("access", "identity", "refresh", "refresh-id"))
        whenever(tokenIssuanceService.buildRefreshTokenCookieWithPolicy(any(), any(), any())).thenReturn(cookie)
        whenever(tokenIssuanceService.generateCsrfToken()).thenReturn("csrf")
        whenever(tokenIssuanceService.buildCsrfTokenCookie(any(), any())).thenReturn(cookie)
        whenever(oauthTokenHandoffService.create(any(), any(), any())).thenReturn("handoff")
    }

    private fun prepareGoogleSignIn(connection: OrganizationIdentityProviderConfig)
    {
        prepareState(IdentityProviderType.GOOGLE, connection)
        whenever(provider.validateIdToken(any(), any(), anyOrNull()))
            .thenReturn(OAuthUserInfo("member@process.test", "subject-1", null, null, emailVerified = true))
    }

    private fun prepareState(
        providerType: IdentityProviderType,
        connection: OrganizationIdentityProviderConfig,
    )
    {
        whenever(identityProviderRegistry.getProvider(providerType)).thenReturn(provider)
        whenever(redirectUriResolver.resolve(providerType)).thenReturn("https://app.process.test/callback")
        whenever(configurationService.baseUrl).thenReturn("https://app.process.test")
        whenever(provider.exchangeCodeForTokens(any(), any(), anyOrNull(), anyOrNull()))
            .thenReturn(OAuthTokenResponse("id-token", null, "member@process.test", "subject-1", null))
        whenever(oauthStateService.verifyAndConsumeState("state", providerType)).thenReturn(
            VerifiedOAuthState(
                flow = "signin",
                provider = providerType,
                nonce = "state-nonce",
                orgIdpConfigId = connection.id,
            )
        )
    }

    private fun microsoftToken(emailClaims: String): String
    {
        val now = Instant.now().epochSecond
        val payload = """{"iss":"https://login.microsoftonline.com/tenant-1/v2.0","aud":"microsoft-client",""" +
            """"sub":"subject-1","oid":"object-1","tid":"tenant-1","email":"member@process.test",""" +
            """"nonce":"state-nonce","iat":$now,"exp":${now + 300}$emailClaims}"""
        val encoder = Base64.getUrlEncoder().withoutPadding()
        val header = encoder.encodeToString("""{"alg":"RS256","kid":"key-1"}""".toByteArray())
        return "$header.${encoder.encodeToString(payload.toByteArray())}.signature"
    }

    private companion object
    {
        const val LINK_REQUIRED = "https://app.process.test/sign-in?errorCode=OAUTH_ACCOUNT_LINK_REQUIRED"
    }
}
