package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.exception.InactiveAccountException
import com.docuhyphen.app.api.exception.InvalidSignInCredentialsException
import com.docuhyphen.app.api.exception.OTPExpiredException
import com.docuhyphen.app.api.exception.SignUpRequiredException
import com.docuhyphen.app.api.exception.TemporaryPasswordExpiredException
import com.docuhyphen.app.api.model.auth.TokenTriple
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.MfaRecord
import com.docuhyphen.app.api.model.entity.MultifactorAuthenticationStatus.PENDING
import com.docuhyphen.app.api.model.entity.MultifactorAuthenticationType.EMAIL
import com.docuhyphen.app.api.model.entity.MultifactorAuthenticationType.GOOGLE_AUTHENTICATOR
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.communication.OtpService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.identity.OrganizationIdentityPolicyService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.*
import java.sql.Timestamp
import java.time.Instant

class SignInServiceTest
{
    private val authenticationService = mock<AuthenticationService>()
    private val tokenIssuanceService = mock<TokenIssuanceService>()
    private val mfaService = mock<MfaService>()
    private val appUserService = mock<AppUserService>()
    private val otpService = mock<OtpService>()
    private val configurationService = mock<ConfigurationService>()
    private val emailService = mock<EmailService>()
    private val emailTemplateService = mock<EmailTemplateService>()
    private val organizationIdentityPolicyService = mock<OrganizationIdentityPolicyService>()
    private val authenticatorMfaService = mock<AuthenticatorMfaService>()

    private val service = SignInService(
        authenticationService,
        tokenIssuanceService,
        mfaService,
        appUserService,
        otpService,
        configurationService,
        emailService,
        emailTemplateService,
        organizationIdentityPolicyService,
        authenticatorMfaService,
    )

    @Test
    fun `email sign in OTP still expires by email OTP expiry timestamp`()
    {
        val record = expiredMfaRecord(EMAIL)
        whenever(mfaService.getMfaRecordByEmailAndSessionIdForUpdate("user@example.com", "session-id"))
            .thenReturn(record)

        assertThrows<OTPExpiredException> {
            service.completeSignIn("user@example.com", "123456", "session-id")
        }

        verify(otpService, never()).verifyEmailOtp(any(), any())
        verify(authenticatorMfaService, never()).verifyUserCode(any(), any())
    }

    @Test
    fun `authenticator app sign in ignores email OTP expiry timestamp`()
    {
        val appUser = AppUser().apply {
            email = "user@example.com"
            mfaType = GOOGLE_AUTHENTICATOR
            authenticatorSecretEncrypted = "encrypted-secret"
        }
        val record = expiredMfaRecord(GOOGLE_AUTHENTICATOR, appUser)
        val tokenTriple = TokenTriple(
            accessToken = "access-token",
            idToken = "id-token",
            refreshToken = "refresh-token",
            refreshTokenJti = "refresh-token-jti",
        )

        whenever(mfaService.getMfaRecordByEmailAndSessionIdForUpdate("user@example.com", "session-id"))
            .thenReturn(record)
        whenever(configurationService.getMaxSignInAttempts()).thenReturn(3)
        whenever(authenticatorMfaService.verifyUserCode(appUser, "123456")).thenReturn(true)
        whenever(tokenIssuanceService.issueTokenTriple(appUser, null, null)).thenReturn(tokenTriple)

        val result = service.completeSignIn("user@example.com", "123456", "session-id")

        assertEquals(tokenTriple, result)
        verify(authenticatorMfaService).verifyUserCode(appUser, "123456")
        verify(mfaService).updateRecord(record)
        verify(mfaService).removeMfaRecord(record)
    }

    @Test
    fun `placeholder account fails password sign in exactly like an unknown address`()
    {
        val placeholder = AppUser().apply {
            email = "invited@example.com"
            isTemporary = true
            isActive = false
        }
        whenever(appUserService.findByEmail("invited@example.com")).thenReturn(placeholder)

        val placeholderFailure = assertThrows<InvalidSignInCredentialsException> {
            service.initiateSignIn("invited@example.com", "Any-Password-42!", CLIENT_IP)
        }
        val unknownFailure = assertThrows<InvalidSignInCredentialsException> {
            service.initiateSignIn("unknown@example.com", "Any-Password-42!", CLIENT_IP)
        }

        assertEquals(unknownFailure.message, placeholderFailure.message)
        verifyNoInteractions(mfaService)
    }

    @Test
    fun `inactive account with a wrong password fails like an unknown address`()
    {
        whenever(appUserService.findByEmail("inactive@example.com")).thenReturn(inactiveUser())
        whenever(authenticationService.validatePassword("Wrong-Password-42!", "stored-hash")).thenReturn(false)

        assertThrows<InvalidSignInCredentialsException> {
            service.initiateSignIn("inactive@example.com", "Wrong-Password-42!", CLIENT_IP)
        }
        verifyNoInteractions(mfaService)
    }

    @Test
    fun `inactive account state is reported only after the password is proven`()
    {
        whenever(appUserService.findByEmail("inactive@example.com")).thenReturn(inactiveUser())
        whenever(authenticationService.validatePassword("Right-Password-42!", "stored-hash")).thenReturn(true)

        assertThrows<InactiveAccountException> {
            service.initiateSignIn("inactive@example.com", "Right-Password-42!", CLIENT_IP)
        }
        verifyNoInteractions(mfaService)
    }

    @Test
    fun `password sign in decides account eligibility before the temporary password rule`()
    {
        whenever(authenticationService.validatePassword("Right-Password-42!", "stored-hash")).thenReturn(true)

        accountStates.forEach { (state, refusal) ->
            val account = account(state).apply {
                password = "stored-hash"
                isPasswordTemporary = true
            }
            whenever(appUserService.findByEmail("member@example.com")).thenReturn(account)

            val failure = assertThrows<RuntimeException> {
                service.initiateSignIn("member@example.com", "Right-Password-42!", CLIENT_IP)
            }

            assertEquals(refusal ?: TemporaryPasswordExpiredException::class.java, failure.javaClass, "$state")
        }

        verifyNoInteractions(mfaService)
    }

    @Test
    fun `sign in completion issues tokens only to an eligible account`()
    {
        val tokenTriple = TokenTriple("access-token", "id-token", "refresh-token", "refresh-token-jti")
        whenever(configurationService.getMaxSignInAttempts()).thenReturn(3)
        whenever(otpService.verifyEmailOtp("123456", "hashed-token")).thenReturn(true)

        accountStates.forEach { (state, refusal) ->
            clearInvocations(mfaService, tokenIssuanceService)
            val account = account(state)
            val record = expiredMfaRecord(EMAIL, account).apply {
                expiryDateTime = Timestamp.from(Instant.now().plusSeconds(60))
            }
            whenever(mfaService.getMfaRecordByEmailAndSessionIdForUpdate("member@example.com", "session-id"))
                .thenReturn(record)
            whenever(tokenIssuanceService.issueTokenTriple(account, null, null)).thenReturn(tokenTriple)

            val result = runCatching { service.completeSignIn("member@example.com", "123456", "session-id") }

            assertEquals(refusal, result.exceptionOrNull()?.javaClass, "$state")
            verify(mfaService).updateRecord(record)
            if (refusal == null)
            {
                assertEquals(tokenTriple, result.getOrNull())
                verify(mfaService).removeMfaRecord(record)
            }
            else
            {
                verify(mfaService, never()).removeMfaRecord(any())
                verifyNoInteractions(tokenIssuanceService)
            }
        }
    }

    private val accountStates: List<Pair<Triple<Boolean, Boolean, Boolean>, Class<out RuntimeException>?>> = listOf(
        Triple(false, true, false) to null,
        Triple(false, false, false) to InactiveAccountException::class.java,
        Triple(false, true, true) to InactiveAccountException::class.java,
        Triple(false, false, true) to InactiveAccountException::class.java,
        Triple(true, true, false) to SignUpRequiredException::class.java,
        Triple(true, false, false) to SignUpRequiredException::class.java,
        Triple(true, true, true) to InactiveAccountException::class.java,
        Triple(true, false, true) to InactiveAccountException::class.java,
    )

    private fun account(state: Triple<Boolean, Boolean, Boolean>): AppUser = AppUser().apply {
        email = "member@example.com"
        isTemporary = state.first
        isActive = state.second
        deprovisionedAt = if (state.third) Timestamp.from(Instant.now()) else null
    }

    private fun inactiveUser(): AppUser = AppUser().apply {
        email = "inactive@example.com"
        isActive = false
        password = "stored-hash"
    }

    private fun expiredMfaRecord(
        mfaType: com.docuhyphen.app.api.model.entity.MultifactorAuthenticationType,
        appUser: AppUser = AppUser().apply {
            email = "user@example.com"
            this.mfaType = mfaType
        },
    ): MfaRecord = MfaRecord().apply {
        this.appUser = appUser
        this.mfaToken = "hashed-token"
        this.expiryDateTime = Timestamp.from(Instant.now().minusSeconds(60))
        this.mfaType = mfaType
        this.status = PENDING
        this.sessionId = "session-id"
    }

    private companion object
    {
        const val CLIENT_IP = "192.0.2.30"
    }
}
