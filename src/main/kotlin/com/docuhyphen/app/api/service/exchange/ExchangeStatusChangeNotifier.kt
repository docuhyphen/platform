package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import com.docuhyphen.app.api.model.realtime.RealtimeMessage
import com.docuhyphen.app.api.model.realtime.RealtimeMessageType
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.realtime.RealtimeEventService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.ZoneId
import java.time.format.DateTimeFormatter

@ApplicationScoped
class ExchangeStatusChangeNotifier @Inject constructor(
    private val emailService: EmailService,
    private val emailTemplateService: EmailTemplateService,
    private val realtimeEventService: RealtimeEventService,
    private val shareService: ShareService,
    private val lifecycleNotificationService: ExchangeLifecycleNotificationService,
    private val recipientContacts: ExchangeRecipientContactResolver,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeStatusChangeNotifier::class.java)
        private val EMAIL_DATE_FORMAT: DateTimeFormatter =
            DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm z")
    }

    fun sendStatusChangeEmails(
        session: Exchange,
        status: ExchangeStatus,
        rejectionReasonOverride: String? = null,
    )
    {
        when (status)
        {
            ExchangeStatus.INITIATED ->
            {
                sendStatusChangeEmailForAudience(
                    session = session,
                    status = status,
                    audience = EmailAudience.RECIPIENT,
                    rejectionReasonOverride = rejectionReasonOverride,
                )
            }

            ExchangeStatus.ACCEPTED_STARTED,
            ExchangeStatus.REJECTED ->
            {
                sendStatusChangeEmailForAudience(
                    session = session,
                    status = status,
                    audience = EmailAudience.INITIATOR,
                    rejectionReasonOverride = rejectionReasonOverride,
                )
                sendStatusChangeEmailForAudience(
                    session = session,
                    status = status,
                    audience = EmailAudience.RECIPIENT,
                    rejectionReasonOverride = rejectionReasonOverride,
                )
            }

            ExchangeStatus.ENDED ->
            {
                sendStatusChangeEmailForAudience(
                    session = session,
                    status = status,
                    audience = EmailAudience.INITIATOR,
                    rejectionReasonOverride = rejectionReasonOverride,
                )
                sendStatusChangeEmailForAudience(
                    session = session,
                    status = status,
                    audience = EmailAudience.RECIPIENT,
                    rejectionReasonOverride = rejectionReasonOverride,
                )
            }

            ExchangeStatus.RESCINDED ->
            {
                sendStatusChangeEmailForAudience(
                    session = session,
                    status = status,
                    audience = EmailAudience.INITIATOR,
                    rejectionReasonOverride = rejectionReasonOverride,
                )
                sendStatusChangeEmailForAudience(
                    session = session,
                    status = status,
                    audience = EmailAudience.RECIPIENT,
                    rejectionReasonOverride = rejectionReasonOverride,
                )
            }
        }
    }

    fun broadcastStatusChange(session: Exchange, newStatus: ExchangeStatus)
    {
        runCatching {
            val exchangeId = session.id

            val message = RealtimeMessage(
                type = RealtimeMessageType.EXCHANGE_STATUS_CHANGED,
                exchangeId = exchangeId.toString(),
                status = newStatus.name,
            )

            realtimeEventService.broadcastToExchange(
                exchangeId,
                message,
            )

            session.initiator?.id?.let { realtimeEventService.broadcastToUser(it, message) }
            shareService.recipientUserIds(session.id).forEach { realtimeEventService.broadcastToUser(it, message) }
            lifecycleNotificationService.publish(session, newStatus)
        }.onFailure { e ->
            logger.warn("Failed to broadcast status change for session={} status={}", session.id, newStatus, e)
        }
    }

    private enum class EmailAudience
    {
        INITIATOR,
        RECIPIENT,
    }

    private fun sendStatusChangeEmailForAudience(
        session: Exchange,
        status: ExchangeStatus,
        audience: EmailAudience,
        rejectionReasonOverride: String? = null,
    )
    {
        val destination = when (audience)
        {
            EmailAudience.INITIATOR -> session.initiator?.email
            EmailAudience.RECIPIENT ->
                recipientContacts.resolveRecipientEmail(
                    session.id,
                    includeInactive = status == ExchangeStatus.REJECTED || status == ExchangeStatus.RESCINDED,
                )
        } ?: return

        val includeInactiveRecipient =
            status == ExchangeStatus.REJECTED ||
                    status == ExchangeStatus.ENDED ||
                    status == ExchangeStatus.RESCINDED

        val template = emailTemplateService.renderExchangeStatusEmail(
            status = status,
            audience = when (audience)
            {
                EmailAudience.INITIATOR -> EmailTemplateService.ExchangeStatusEmailAudience.INITIATOR
                EmailAudience.RECIPIENT -> EmailTemplateService.ExchangeStatusEmailAudience.RECIPIENT
            },
            exchangeId = session.id.toString(),
            name = session.name?.ifBlank { "Untitled session" } ?: "Untitled session",
            statusText = statusText(status),
            initiatorLabel = recipientContacts.resolveUserLabel(session.initiator?.id) ?: "Unknown",
            recipientLabel = recipientContacts.resolveRecipientLabel(
                session.id,
                includeInactive = includeInactiveRecipient,
            ),
            documents = session.documents.map { it.title.trim() }.filter { it.isNotBlank() },
            lastActivity = formatTimestamp(session.lastActivity),
            rejectionReason = rejectionReasonOverride ?: session.rejectionReason,
            endedAt = formatTimestamp(session.endDate),
        )
            ?: return

        emailService.sendEmail(destination, template.subject, template.body, useHtml = true)
    }

    private fun statusText(status: ExchangeStatus): String
    {
        return status.name
            .replace('_', ' ')
            .lowercase()
            .split(" ")
            .joinToString(" ") { token -> token.replaceFirstChar { if (it.isLowerCase()) it.titlecase() else it.toString() } }
    }

    private fun formatTimestamp(timestamp: Timestamp?): String
    {
        if (timestamp == null)
        {
            return "Not available"
        }

        return EMAIL_DATE_FORMAT.format(timestamp.toInstant().atZone(ZoneId.systemDefault()))
    }
}
