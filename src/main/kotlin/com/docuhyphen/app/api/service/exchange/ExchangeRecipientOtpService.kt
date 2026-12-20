package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.exception.NoAuthOtpException
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.communication.OtpService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import com.docuhyphen.app.api.model.auth.authz.Decision as AuthDecision

@ApplicationScoped
class ExchangeRecipientOtpService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val otpService: OtpService,
    private val noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val emailTemplateService: EmailTemplateService,
    private val emailService: EmailService,
    private val recipientContacts: ExchangeRecipientContactResolver,
    private val otpLockout: ExchangeRecipientOtpLockout,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeRecipientOtpService::class.java)
        private const val OTP_VALIDITY_SECONDS: Long = 600
    }

    fun issueRecipientOtp(exchangeId: String, noAuthAccessToken: String? = null): Exchange
    {
        val sessionUUID = UUID.fromString(exchangeId)

        val session = exchangeRepository.findByIdForUpdate(sessionUUID)
            ?: throw ExchangeNotFoundException("Exchange not found")

        if (noAuthAccessToken != null)
        {
            noAuthExchangeAccessTokenService.requireValid(session, noAuthAccessToken)
        }
        else
        {
            val principal = authorizationContextFactory.currentPrincipal()
                ?: throw ForbiddenException("Exchange not found")
            if (authorizationService.authorize(
                    principal,
                    Action.EXCHANGE_MANAGE_ACCESS,
                    ResourceRef.exchange(sessionUUID),
                    authorizationContextFactory.currentContext(),
                ) is AuthDecision.Deny
            )
            {
                throw ForbiddenException("Exchange not found")
            }
        }

        if (session.requireRecipientSignIn)
        {
            if (noAuthAccessToken != null)
            {
                throw ForbiddenException("Exchange not found")
            }
            throw IllegalArgumentException("Save changes before sending an access code.")
        }

        if (session.status == ExchangeStatus.ACCEPTED_STARTED && noAuthAccessToken != null)
        {
            throw ForbiddenException("Exchange not found")
        }

        if (
            session.status == ExchangeStatus.ENDED ||
            session.status == ExchangeStatus.REJECTED ||
            session.status == ExchangeStatus.RESCINDED
        )
        {
            throw IllegalArgumentException("Exchange has already ended")
        }

        otpLockout.throwIfOtpLocked(sessionUUID)

        val existingExpiry = session.recipientOtpExpiry?.toInstant()
        if (noAuthAccessToken != null && existingExpiry != null && existingExpiry.isAfter(Instant.now()))
        {
            logger.info("noAuthOtp.issue.skipped exchangeId={} reason=EXISTING_OTP_VALID", exchangeId)
            return session
        }
        val recipientEmail = recipientContacts.resolveRecipientEmail(session.id)
            ?: throw IllegalArgumentException("Exchange has no recipient email")

        val otp = otpService.generateEmailOtp()
        val accessToken = noAuthExchangeAccessTokenService.issue(session)
        session.recipientOtpHash = otpService.hashOtp(otp)
        session.recipientOtpExpiry = Timestamp.from(Instant.now().plusSeconds(OTP_VALIDITY_SECONDS))
        exchangeRepository.update(session)
        otpLockout.clear(sessionUUID)
        logger.info("noAuthOtp.issue.success exchangeId={} recipientEmail={}", exchangeId, recipientEmail)

        val renderedOtpEmail = emailTemplateService.renderNoAuthExchangeOtpEmail(
            exchangeId = sessionUUID.toString(),
            name = session.name.orEmpty(),
            otp = otp,
            accessToken = accessToken,
            expiryMinutes = OTP_VALIDITY_SECONDS / 60,
            initiatorName = session.initiator?.person?.let { "${it.firstName ?: ""} ${it.lastName ?: ""}".trim() }
                ?.takeIf { it.isNotBlank() }
                ?: session.initiator?.email,
        )

        emailService.sendEmail(
            recipientEmail,
            renderedOtpEmail.subject,
            renderedOtpEmail.body,
            useHtml = true,
        )

        return session
    }

    fun verifyRecipientOtp(session: Exchange, providedOtp: String?)
    {
        val exchangeId = session.id

        otpLockout.throwIfOtpLocked(exchangeId)

        if (providedOtp.isNullOrBlank())
        {
            throw NoAuthOtpException("Verification code is required", "OTP_REQUIRED")
        }
        val storedHash = session.recipientOtpHash
            ?: throw NoAuthOtpException("No verification code has been issued for this session", "OTP_NOT_ISSUED")
        val expiry = session.recipientOtpExpiry
            ?: throw NoAuthOtpException("Verification code has expired", "OTP_EXPIRED")
        if (expiry.before(Timestamp.from(Instant.now())))
        {
            throw NoAuthOtpException("Verification code has expired", "OTP_EXPIRED")
        }
        if (!otpService.verifyEmailOtp(providedOtp, storedHash))
        {
            otpLockout.registerOtpFailure(exchangeId)
            logger.info("noAuthOtp.verify.failed exchangeId={} reason=OTP_INVALID", exchangeId)
            throw NoAuthOtpException("Invalid verification code", "OTP_INVALID")
        }

        session.recipientOtpHash = null
        session.recipientOtpExpiry = null
        exchangeRepository.update(session)
        otpLockout.clear(exchangeId)
        logger.info("noAuthOtp.verify.success exchangeId={}", exchangeId)
    }
}
