package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.model.auth.VerifiedOAuthState
import com.docuhyphen.app.api.model.auth.idp.OAuthTokenResponse
import com.docuhyphen.app.api.model.auth.idp.OAuthUserInfo
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderRegistry
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderStrategy
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.identity.OrganizationIdentityPolicyService
import com.docuhyphen.app.api.service.identity.OrganizationIdpRuntimeCredentialService
import com.docuhyphen.app.api.service.security.SecurityIncidentService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class OAuthCallbackServiceExistingAccountTest
{
    private val provider = mock<IdentityProviderStrategy>()
    private val identityProviderRegistry = mock<IdentityProviderRegistry>()
    private val oauthUserLinkingService = mock<OAuthUserLinkingService>()
    private val tokenIssuanceService = mock<TokenIssuanceService>()
    private val configurationService = mock<ConfigurationService>()
    private val oauthStateService = mock<OAuthStateService>()
    private val authAuditService = mock<AuthAuditService>()
    private val oauthTokenHandoffService = mock<OAuthTokenHandoffService>()
    private val redirectUriResolver = mock<OAuthRedirectUriResolver>()
    private val organizationIdentityPolicyService = mock<OrganizationIdentityPolicyService>()
    private val service = OAuthCallbackService(
        identityProviderRegistry,
        oauthUserLinkingService,
        tokenIssuanceService,
        mock<AppUserService>(),
        configurationService,
        oauthStateService,
        authAuditService,
        mock<AuthRateLimitService>(),
        mock<SecurityIncidentService>(),
        organizationIdentityPolicyService,
        mock<OrganizationIdpRuntimeCredentialService>(),
        mock<StepUpAuthService>(),
        oauthTokenHandoffService,
        redirectUriResolver,
    )

    @Test
    fun `only the organization's own connection is reported as its directory`()
    {
        val configurationId = UUID.randomUUID()
        val organization = Organization()
        prepareCallback(configurationId)
        whenever(oauthUserLinkingService.linkOrCreateUser(any(), any(), anyOrNull(), any()))
            .thenThrow(ExistingAccountNotLinkedException("Synthetic existing account"))

        listOf(
            Triple(organization, true, true),
            Triple(organization, false, false),
            Triple(null, true, false),
        ).forEach { (trustedOrganization, namesDirectory, expected) ->
            clearInvocations(oauthUserLinkingService)
            whenever(organizationIdentityPolicyService.resolveTrustedOrganizationForOAuth(any(), any(), anyOrNull()))
                .thenReturn(trustedOrganization)
            whenever(organizationIdentityPolicyService.namesOwnDirectory(configurationId)).thenReturn(namesDirectory)

            service.handleCallback("google", "code", "state", "request-1", "192.0.2.40", null)

            verify(oauthUserLinkingService).linkOrCreateUser(
                eq(IdentityProviderType.GOOGLE),
                any(),
                if (trustedOrganization == null) isNull() else eq(trustedOrganization),
                eq(expected),
            )
        }
    }

    @Test
    fun `provider sign-in for an unlinked existing account is sent to sign in without a session`()
    {
        prepareCallback(null)
        whenever(oauthUserLinkingService.linkOrCreateUser(any(), any(), anyOrNull(), any()))
            .thenThrow(ExistingAccountNotLinkedException("Synthetic existing account"))

        val redirect = service.handleCallback("google", "code", "state", "request-1", "192.0.2.40", null)

        assertEquals(
            "https://process.test/sign-in?errorCode=OAUTH_ACCOUNT_LINK_REQUIRED",
            redirect.location.toString(),
        )
        assertTrue(redirect.cookies.isEmpty())
        verify(oauthUserLinkingService, never()).createLink(any(), any(), any(), any())
        verifyNoInteractions(tokenIssuanceService, oauthTokenHandoffService)
        verify(authAuditService).emit(
            action = eq("OAUTH_CALLBACK"),
            outcome = eq("DENY"),
            reasonCode = eq(RevocationReasonCode.SECURITY_POLICY),
            actorId = isNull(),
            actorRole = anyOrNull(),
            sessionId = anyOrNull(),
            organizationId = anyOrNull(),
            requestId = eq("request-1"),
            reason = anyOrNull(),
            beforeSnapshot = anyOrNull(),
            afterSnapshot = anyOrNull(),
            targetType = anyOrNull(),
            targetId = anyOrNull(),
            structuredDetails = any(),
        )
    }

    private fun prepareCallback(configurationId: UUID?)
    {
        whenever(identityProviderRegistry.getProvider(IdentityProviderType.GOOGLE)).thenReturn(provider)
        whenever(redirectUriResolver.resolve(IdentityProviderType.GOOGLE)).thenReturn("https://process.test/callback")
        whenever(configurationService.baseUrl).thenReturn("https://process.test")
        whenever(provider.exchangeCodeForTokens(any(), any(), anyOrNull(), anyOrNull()))
            .thenReturn(OAuthTokenResponse("id-token", null, "member@process.test", "subject-1", null))
        whenever(provider.validateIdToken(any(), any(), anyOrNull()))
            .thenReturn(OAuthUserInfo("member@process.test", "subject-1", null, null))
        whenever(oauthStateService.verifyAndConsumeState("state", IdentityProviderType.GOOGLE)).thenReturn(
            VerifiedOAuthState(
                flow = "signin",
                provider = IdentityProviderType.GOOGLE,
                nonce = "state-nonce",
                orgIdpConfigId = configurationId,
            )
        )
    }
}
