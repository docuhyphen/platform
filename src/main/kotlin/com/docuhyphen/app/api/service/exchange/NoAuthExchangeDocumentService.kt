package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeDocumentNotFoundException
import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.model.auth.authz.ShareConstraints
import com.docuhyphen.app.api.model.dto.DocumentThumbnailResult
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.realtime.RealtimeMessageType
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.audit.catalog.AuditActorKind
import com.docuhyphen.app.api.service.audit.catalog.AuditEventType
import com.docuhyphen.app.api.service.notification.UserNotificationPreference
import com.docuhyphen.app.api.service.storage.FileStorageService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.io.File
import java.sql.Timestamp
import java.time.Instant

@ApplicationScoped
class NoAuthExchangeDocumentService @Inject constructor(
    private val sessionRepo: ExchangeRepository,
    private val auditService: ExchangeDocumentAuditService,
    private val fileStorageService: FileStorageService,
    private val documentContentHashService: DocumentContentHashService,
    private val documentThumbnailService: DocumentThumbnailService,
    private val shareService: ShareService,
    private val noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    private val noAuthExchangeAccessWindowService: NoAuthExchangeAccessWindowService,
    private val documentVersionService: ExchangeDocumentVersionService,
    private val locator: ExchangeDocumentLocator,
    private val notifier: ExchangeDocumentNotifier,
    private val accessAudit: ExchangeDocumentAccessAuditRecorder,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(NoAuthExchangeDocumentService::class.java)
    }

    fun uploadNoAuthDocument(
        file: File?,
        extension: String?,
        exchangeId: String?,
        documentId: String?,
        encryptionMode: DocumentEncryptionMode?,
        noAuthAccessToken: String?,
    ): Document
    {
        if (exchangeId == null) throw IllegalArgumentException("Session ID cannot be null")
        if (documentId == null) throw IllegalArgumentException("Document ID cannot be null")

        val exchange = locator.getExchange(exchangeId)
        noAuthExchangeAccessTokenService.requireValid(exchange, noAuthAccessToken)
        val document = locator.getDocument(exchange, documentId)

        if (exchange.requireRecipientSignIn)
        {
            logger.warn("Attempted no-auth upload for session {} after sign-in requirement was enabled", exchange.id)
            throw IllegalArgumentException("This request now requires sign in. Please sign in to continue.")
        }

        if (exchange.status != ExchangeStatus.ACCEPTED_STARTED && exchange.status != ExchangeStatus.INITIATED)
        {
            logger.error("Attempted to update an Exchange with an invalid status")
            throw IllegalArgumentException("Exchange not found")
        }

        if (
            exchange.status == ExchangeStatus.ENDED ||
            exchange.status == ExchangeStatus.REJECTED ||
            exchange.status == ExchangeStatus.RESCINDED
        )
        {
            logger.error("Attempted to update an Exchange that has ended or rejected: ${exchange.status}")
            throw IllegalArgumentException("Exchange not found")
        }

        if (document.isDeleted)
        {
            throw ExchangeDocumentNotFoundException("Document not found")
        }

        if (!shareService.recipientConstraintAllows(exchange.id, "allow_document_upload"))
        {
            throw IllegalArgumentException("Permission to upload document not granted")
        }

        ensureNoAuthAccessWindowActive(exchange)

        ExchangeDocumentValidation.validateFileAndExtension(file, extension, document.restrictedType)

        val creator = shareService.primaryRecipientPrincipal(exchange.id)
            ?: throw IllegalArgumentException("Permission to upload document not granted")

        document.hash = documentContentHashService.sha256(file!!)
        document.type = DocumentType.fromFileExtension(extension!!)
        document.uploadDate = Timestamp.from(Instant.now())
        document.lastUpdatedBy = null
        sessionRepo.update(exchange)

        fileStorageService.uploadDocument(file, "${document.id}$extension")
        documentThumbnailService.scheduleGeneration(document)
        notifier.resolveRecipientEmail(exchange.id)
            ?.let { auditService.logAction(document, DocumentAuditAction.UPLOAD, it) }

        documentVersionService.recordUploadedFileAsVersion(
            document,
            file,
            creator,
            encryptionMode ?: DocumentEncryptionMode.INTERNAL,
        )

        notifier.broadcastDocumentEvent(exchange.id, RealtimeMessageType.EXCHANGE_DOCUMENT_UPDATED, document.id)
        notifier.publishDocumentNotification(
            exchange = exchange,
            document = document,
            actorUserId = null,
            preference = UserNotificationPreference.DOCUMENT_UPLOADED,
            type = "document.uploaded",
            title = "Document uploaded",
            action = "was uploaded in",
        )

        return document
    }

    private fun ensureNoAuthAccessWindowActive(exchange: Exchange)
    {
        noAuthExchangeAccessWindowService.ensureActive(exchange)
    }

    fun downloadNoAuthSessionDocument(
        exchangeId: String?,
        documentId: String?,
        noAuthAccessToken: String?,
    ): File
    {
        if (exchangeId == null) throw IllegalArgumentException("Session ID cannot be null")
        if (documentId == null) throw IllegalArgumentException("Document ID cannot be null")

        val exchange = locator.getExchange(exchangeId)
        noAuthExchangeAccessTokenService.requireValid(exchange, noAuthAccessToken)
        val document = locator.getDocument(exchange, documentId)

        if (exchange.requireRecipientSignIn)
        {
            logger.warn("Attempted no-auth download for session {} after sign-in requirement was enabled", exchange.id)
            throw IllegalArgumentException("This request now requires sign in. Please sign in to continue.")
        }

        if (exchange.status != ExchangeStatus.ACCEPTED_STARTED && exchange.status != ExchangeStatus.INITIATED)
        {
            logger.error("Attempted to update an Exchange with an invalid status")
            throw IllegalArgumentException("Exchange not found")
        }

        if (
            exchange.status == ExchangeStatus.ENDED ||
            exchange.status == ExchangeStatus.REJECTED ||
            exchange.status == ExchangeStatus.RESCINDED
        )
        {
            logger.error("Attempted to update an Exchange that has ended or rejected: ${exchange.status}")
            throw IllegalArgumentException("Exchange not found")
        }

        ensureNoAuthAccessWindowActive(exchange)

        val constraintsJson = shareService.recipientConstraintsJson(exchange.id)
        val constraints = ShareConstraints.parse(constraintsJson)
        val downloadAllowed = constraints?.canDownload != false &&
                (constraintsJson?.contains("\"allow_document_download\":true") == true ||
                        constraints?.canDownload == true)
        if (!downloadAllowed)
        {
            logger.warn("No-auth download blocked for Exchange {} because download is disabled", exchange.id)
            throw ForbiddenException("Permission to download document not granted")
        }

        if (document.isDeleted)
        {
            throw ExchangeDocumentNotFoundException("Document not found")
        }

        val fileKey = "${document.id}${DocumentType.toFileExtension(document.type!!)}"
        accessAudit.recordDocumentAccessEvent(
            eventType = AuditEventType.DOCUMENT_NO_AUTH_DOWNLOAD,
            document = document,
            exchange = exchange,
            actorKind = AuditActorKind.PUBLIC_LINK,
            actorId = null,
        )
        return fileStorageService.downloadDocument(fileKey)
    }

    fun getNoAuthDocumentThumbnail(
        exchangeId: String?,
        documentId: String?,
        noAuthAccessToken: String?,
    ): DocumentThumbnailResult
    {
        if (exchangeId == null) throw IllegalArgumentException("Session ID cannot be null")
        if (documentId == null) throw IllegalArgumentException("Document ID cannot be null")

        val exchange = locator.getExchange(exchangeId)
        noAuthExchangeAccessTokenService.requireValid(exchange, noAuthAccessToken)
        val document = locator.getDocument(exchange, documentId)

        if (exchange.requireRecipientSignIn)
        {
            logger.warn(
                "Attempted no-auth thumbnail access for session {} after sign-in requirement was enabled",
                exchange.id
            )
            throw IllegalArgumentException("This request now requires sign in. Please sign in to continue.")
        }

        if (
            exchange.status == ExchangeStatus.ENDED ||
            exchange.status == ExchangeStatus.REJECTED ||
            exchange.status == ExchangeStatus.RESCINDED
        )
        {
            logger.error("Attempted to access thumbnail for an Exchange that has ended or rejected: ${exchange.status}")
            throw ExchangeNotFoundException("Exchange not found")
        }

        ensureNoAuthAccessWindowActive(exchange)

        if (document.isDeleted)
        {
            throw ExchangeDocumentNotFoundException("Document not found")
        }

        return documentThumbnailService.getOrGenerate(document)
    }
}
