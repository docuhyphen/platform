package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.NoAuthOtpException
import com.docuhyphen.app.api.model.exchange.ExchangeOtpAttemptState
import jakarta.enterprise.context.ApplicationScoped
import org.slf4j.LoggerFactory
import java.time.Instant
import java.util.*
import java.util.concurrent.ConcurrentHashMap

@ApplicationScoped
class ExchangeRecipientOtpLockout
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeRecipientOtpLockout::class.java)
        private const val OTP_MAX_FAILED_ATTEMPTS: Int = 5
        private const val OTP_LOCKOUT_SECONDS: Long = 300
    }

    private val otpAttemptStates: MutableMap<UUID, ExchangeOtpAttemptState> = ConcurrentHashMap()

    fun throwIfOtpLocked(exchangeId: UUID)
    {
        val now = Instant.now()
        val state = otpAttemptStates[exchangeId] ?: return
        val lockedUntil = state.lockedUntil
        if (lockedUntil == null)
        {
            return
        }
        if (lockedUntil.isAfter(now))
        {
            val secondsLeft = java.time.Duration.between(now, lockedUntil).seconds.coerceAtLeast(1)
            logger.info(
                "noAuthOtp.verify.rejected exchangeId={} reason=OTP_LOCKED retryAfterSeconds={}",
                exchangeId,
                secondsLeft
            )
            throw NoAuthOtpException(
                message = "Too many invalid verification attempts. Try again later.",
                reasonCode = "OTP_LOCKED",
                retryAfterSeconds = secondsLeft,
            )
        }

        otpAttemptStates.remove(exchangeId)
    }

    fun registerOtpFailure(exchangeId: UUID)
    {
        val now = Instant.now()
        val state = otpAttemptStates.computeIfAbsent(exchangeId) { ExchangeOtpAttemptState() }
        if (state.lockedUntil?.isAfter(now) == true)
        {
            return
        }

        state.failedAttempts += 1
        if (state.failedAttempts >= OTP_MAX_FAILED_ATTEMPTS)
        {
            state.failedAttempts = 0
            state.lockedUntil = now.plusSeconds(OTP_LOCKOUT_SECONDS)
            logger.info("noAuthOtp.verify.locked exchangeId={} lockSeconds={}", exchangeId, OTP_LOCKOUT_SECONDS)
        }
    }

    fun clear(exchangeId: UUID)
    {
        otpAttemptStates.remove(exchangeId)
    }
}
