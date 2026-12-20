package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Document
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.realtime.RealtimeMessage
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.notification.InAppNotificationService
import com.docuhyphen.app.api.service.notification.UserNotificationPreference
import com.docuhyphen.app.api.service.realtime.RealtimeEventService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.time.Instant
import java.time.ZoneOffset
import java.time.format.DateTimeFormatter
import java.util.*

@ApplicationScoped
class ExchangeDocumentNotifier @Inject constructor(
    private val realtimeEventService: RealtimeEventService,
    private val inAppNotificationService: InAppNotificationService,
    private val shareService: ShareService,
    private val appUserService: AppUserService,
    private val emailService: EmailService,
    private val emailTemplateService: EmailTemplateService,
    private val configurationService: ConfigurationService,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeDocumentNotifier::class.java)
        private val emailDateFormatter: DateTimeFormatter =
            DateTimeFormatter.ofPattern("dd MMM yyyy HH:mm:ss 'UTC'")
                .withZone(ZoneOffset.UTC)
    }

    fun broadcastDocumentEvent(exchangeId: UUID, type: String, documentId: UUID)
    {
        runCatching {
            realtimeEventService.broadcastToExchange(
                exchangeId,
                RealtimeMessage(
                    type = type,
                    exchangeId = exchangeId.toString(),
                    documentId = documentId.toString(),
                )
            )
        }.onFailure { e ->
            logger.warn("Failed to broadcast {} for session={} document={}", type, exchangeId, documentId, e)
        }
    }

    fun publishDocumentNotification(
        exchange: Exchange,
        document: Document,
        actorUserId: UUID?,
        preference: UserNotificationPreference,
        type: String,
        title: String,
        action: String,
    )
    {
        val recipients = buildSet {
            exchange.initiator?.id?.let(::add)
            addAll(shareService.recipientUserIds(exchange.id))
        }.filterNot { it == actorUserId }
        val documentLabel = document.title.orEmpty().ifBlank { "Document" }
        val exchangeLabel = exchange.name.orEmpty().ifBlank { exchange.id.toString() }
        recipients.forEach { appUserId ->
            inAppNotificationService.publishIfEnabled(
                appUserId = appUserId,
                preference = preference,
                type = type,
                title = title,
                message = "$documentLabel $action Exchange $exchangeLabel.",
                data = mapOf(
                    "exchangeId" to exchange.id.toString(),
                    "documentId" to document.id.toString(),
                ),
            )
        }
    }

    fun sendUploadNotification(exchange: Exchange, appUser: AppUser, document: Document)
    {
        val recipientEmail = if (exchange.initiator?.id == appUser.id)
        {
            resolveRecipientEmail(exchange.id)
        }
        else
        {
            exchange.initiator?.email
        } ?: return

        val uploadedAtInstant = document.uploadDate?.toInstant() ?: Instant.now()
        val uploaderLabel = listOfNotNull(
            appUser.person?.firstName?.trim()?.takeIf { it.isNotBlank() },
            appUser.person?.lastName?.trim()?.takeIf { it.isNotBlank() },
        ).joinToString(" ").ifBlank { appUser.email }
        val model = mapOf(
            "name" to (exchange.name ?: "Exchange"),
            "documentTitle" to (document.title ?: "Document"),
            "uploaderLabel" to uploaderLabel,
            "uploadedAt" to emailDateFormatter.format(uploadedAtInstant),
            "exchangeId" to exchange.id.toString(),
            "documentId" to document.id.toString(),
            "exchangeLink" to "${configurationService.baseUrl}/exchanges?s=${exchange.id}&d=${document.id}",
            "appName" to configurationService.emailSubjectTitle,
        )

        val subject = "Document uploaded: ${document.title ?: "Document"}"
        val body = emailTemplateService.renderTemplate("exchange-document-uploaded.ftl", model)
        emailService.sendEmail(recipientEmail, subject, body, useHtml = true)

    }

    fun resolveRecipientEmail(exchangeId: UUID): String? =
        shareService.primaryRecipientUserId(exchangeId)?.let { appUserService.getById(it)?.email }
}
