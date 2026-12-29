package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.model.auth.VerifiedOAuthState
import com.docuhyphen.app.api.model.auth.idp.OAuthTokenResponse
import com.docuhyphen.app.api.model.auth.idp.OAuthUserInfo
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderRegistry
import com.docuhyphen.app.api.service.auth.idp.IdentityProviderStrategy
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.identity.OrganizationIdentityPolicyService
import com.docuhyphen.app.api.service.identity.OrganizationIdpRuntimeCredentialService
import com.docuhyphen.app.api.service.security.SecurityIncidentService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.sql.Timestamp
import java.time.Instant
import java.util.*

class OAuthCallbackServiceLinkEligibilityTest
{
    private val provider = mock<IdentityProviderStrategy>()
    private val identityProviderRegistry = mock<IdentityProviderRegistry>()
    private val oauthUserLinkingService = mock<OAuthUserLinkingService>()
    private val tokenIssuanceService = mock<TokenIssuanceService>()
    private val appUserService = mock<AppUserService>()
    private val configurationService = mock<ConfigurationService>()
    private val oauthStateService = mock<OAuthStateService>()
    private val authAuditService = mock<AuthAuditService>()
    private val redirectUriResolver = mock<OAuthRedirectUriResolver>()
    private val service = OAuthCallbackService(
        identityProviderRegistry,
        oauthUserLinkingService,
        tokenIssuanceService,
        appUserService,
        configurationService,
        oauthStateService,
        authAuditService,
        mock<AuthRateLimitService>(),
        mock<SecurityIncidentService>(),
        mock<OrganizationIdentityPolicyService>(),
        mock<OrganizationIdpRuntimeCredentialService>(),
        mock<StepUpAuthService>(),
        mock<OAuthTokenHandoffService>(),
        redirectUriResolver,
    )

    @Test
    fun `a link callback reaches link creation only for an eligible account`()
    {
        whenever(identityProviderRegistry.getProvider(IdentityProviderType.GOOGLE)).thenReturn(provider)
        whenever(redirectUriResolver.resolve(IdentityProviderType.GOOGLE)).thenReturn("https://process.test/callback")
        whenever(configurationService.baseUrl).thenReturn("https://process.test")
        whenever(provider.exchangeCodeForTokens(any(), any(), anyOrNull(), anyOrNull()))
            .thenReturn(OAuthTokenResponse("id-token", null, "member@process.test", "subject-1", null))
        whenever(provider.validateIdToken(any(), any(), anyOrNull()))
            .thenReturn(OAuthUserInfo("member@process.test", "subject-1", null, null))
        whenever(oauthUserLinkingService.createLink(any(), any(), any(), any()))
            .thenThrow(ExternalProviderAlreadyLinkedException("Synthetic link stop"))

        accountStates.forEach { (state, eligible) ->
            clearInvocations(oauthUserLinkingService, authAuditService)
            val account = account(state)
            whenever(appUserService.getById(account.id)).thenReturn(account)
            whenever(oauthStateService.verifyAndConsumeState("state", IdentityProviderType.GOOGLE)).thenReturn(
                VerifiedOAuthState(
                    flow = "link",
                    provider = IdentityProviderType.GOOGLE,
                    nonce = "state-nonce",
                    linkAppUserId = account.id,
                )
            )

            val redirect = service.handleCallback("google", "code", "state", "request-1", "192.0.2.40", null)

            val errorCode = if (eligible) "OAUTH_PROVIDER_CONFLICT" else "OAUTH_ACCOUNT_NOT_ELIGIBLE"
            assertEquals(
                "https://process.test/sign-in?errorCode=$errorCode",
                redirect.location.toString(),
                "$state",
            )
            if (eligible)
            {
                verify(oauthUserLinkingService)
                    .createLink(account, IdentityProviderType.GOOGLE, "subject-1", "member@process.test")
            }
            else
            {
                verifyNoInteractions(oauthUserLinkingService, authAuditService)
            }
        }

        verifyNoInteractions(tokenIssuanceService)
    }

    private val accountStates: List<Pair<Triple<Boolean, Boolean, Boolean>, Boolean>> = listOf(
        Triple(false, true, false) to true,
        Triple(false, false, false) to false,
        Triple(false, true, true) to false,
        Triple(false, false, true) to false,
        Triple(true, true, false) to false,
        Triple(true, false, false) to false,
        Triple(true, true, true) to false,
        Triple(true, false, true) to false,
    )

    private fun account(state: Triple<Boolean, Boolean, Boolean>): AppUser = AppUser().apply {
        id = UUID.randomUUID()
        email = "member@process.test"
        isTemporary = state.first
        isActive = state.second
        deprovisionedAt = if (state.third) Timestamp.from(Instant.now()) else null
    }
}
