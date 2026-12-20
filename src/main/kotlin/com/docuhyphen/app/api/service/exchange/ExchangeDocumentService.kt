package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeDocumentNotFoundException
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.dto.DocumentThumbnailResult
import com.docuhyphen.app.api.model.entity.Document
import com.docuhyphen.app.api.model.entity.DocumentAuditAction
import com.docuhyphen.app.api.model.entity.DocumentEncryptionMode
import com.docuhyphen.app.api.model.entity.DocumentType
import com.docuhyphen.app.api.model.realtime.RealtimeMessageType
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.notification.UserNotificationPreference
import com.docuhyphen.app.api.service.storage.FileStorageService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import java.io.File
import java.sql.Timestamp
import java.time.Instant

@ApplicationScoped
class ExchangeDocumentService @Inject constructor(
    private val sessionRepo: ExchangeRepository,
    private val auditService: ExchangeDocumentAuditService,
    private val authTokenContext: AuthTokenContext,
    private val fileStorageService: FileStorageService,
    private val documentContentHashService: DocumentContentHashService,
    private val documentThumbnailService: DocumentThumbnailService,
    private val documentVersionService: ExchangeDocumentVersionService,
    private val locator: ExchangeDocumentLocator,
    private val authorizer: ExchangeDocumentAuthorizer,
    private val notifier: ExchangeDocumentNotifier,
    private val downloadService: ExchangeDocumentDownloadService,
    private val noAuthDocumentService: NoAuthExchangeDocumentService,
)
{
    @Transactional
    fun addDocument(
        exchangeId: String,
        title: String?,
        documentType: DocumentType?,
        restrictedType: DocumentType?
    ): Document
    {
        val exchange = locator.getExchange(exchangeId)
        ExchangeDocumentValidation.validateSessionMutability(exchange)
        authorizer.validateUserPermissions(exchange, ExchangeDocumentAuthorizer.DocumentAction.ADD)
        ExchangeDocumentValidation.validateTitle(title)
        ExchangeDocumentValidation.validateDocumentTypeRestriction(documentType, restrictedType)

        val document = createDocument(title!!, documentType, restrictedType)
        exchange.documents.add(document)
        sessionRepo.update(exchange)

        val savedDocument = exchange.documents.last()
        authTokenContext.authToken.appUser
            ?.let { auditService.logAction(savedDocument, DocumentAuditAction.CREATED, it) }
            ?: auditService.logAction(savedDocument, DocumentAuditAction.CREATED, actorEmail())

        notifier.broadcastDocumentEvent(exchange.id, RealtimeMessageType.EXCHANGE_DOCUMENT_ADDED, savedDocument.id)
        notifier.publishDocumentNotification(
            exchange = exchange,
            document = savedDocument,
            actorUserId = authTokenContext.authToken.appUser?.id,
            preference = UserNotificationPreference.DOCUMENT_ADDED,
            type = "document.added",
            title = "Document added",
            action = "was added to",
        )

        return savedDocument
    }

    @Transactional
    fun deleteDocument(exchangeId: String, documentId: String)
    {
        val exchange = locator.getExchange(exchangeId)
        ExchangeDocumentValidation.validateSessionMutability(exchange)
        val document = locator.getDocument(exchange, documentId)
        authorizer.validateUserPermissions(exchange, ExchangeDocumentAuthorizer.DocumentAction.DELETE)

        if (document.isDeleted)
        {
            throw ExchangeDocumentNotFoundException("Document not found")
        }

        document.isDeleted = true
        document.updateDate = Timestamp.from(Instant.now())
        sessionRepo.update(exchange)
        documentThumbnailService.scheduleDeletion(document.id.toString())

        authTokenContext.authToken.appUser
            ?.let { auditService.logAction(document, DocumentAuditAction.DELETE, it) }
            ?: auditService.logAction(document, DocumentAuditAction.DELETE, actorEmail())

        notifier.broadcastDocumentEvent(exchange.id, RealtimeMessageType.EXCHANGE_DOCUMENT_REMOVED, document.id)
        notifier.publishDocumentNotification(
            exchange = exchange,
            document = document,
            actorUserId = authTokenContext.authToken.appUser?.id,
            preference = UserNotificationPreference.DOCUMENT_DELETED,
            type = "document.deleted",
            title = "Document deleted",
            action = "was deleted from",
        )
    }

    @Transactional
    fun updateDocument(
        exchangeId: String,
        documentId: String,
        title: String?,
        type: DocumentType?,
        restrictedType: DocumentType?
    ): Document
    {
        val exchange = locator.getExchange(exchangeId)
        ExchangeDocumentValidation.validateSessionMutability(exchange)
        val document = locator.getDocument(exchange, documentId)
        authorizer.validateUserPermissions(exchange, ExchangeDocumentAuthorizer.DocumentAction.UPDATE)
        ExchangeDocumentValidation.validateTitle(title)
        ExchangeDocumentValidation.validateDocumentTypeRestriction(type, restrictedType)

        if (document.isDeleted)
        {
            throw ExchangeDocumentNotFoundException("Document not found")
        }

        document.title = title!!
        document.type = type ?: document.type
        document.restrictedType = restrictedType
        sessionRepo.update(exchange)

        authTokenContext.authToken.appUser
            ?.let { auditService.logAction(document, DocumentAuditAction.UPDATE, it) }
            ?: auditService.logAction(document, DocumentAuditAction.UPDATE, actorEmail())

        notifier.broadcastDocumentEvent(exchange.id, RealtimeMessageType.EXCHANGE_DOCUMENT_UPDATED, document.id)

        return document
    }

    @Transactional
    fun updateDocument(
        exchangeId: String,
        document: Document
    ): Document
    {
        val exchange = locator.getExchange(exchangeId)
        ExchangeDocumentValidation.validateTitle(document.title)

        if (document.isDeleted)
        {
            throw ExchangeDocumentNotFoundException("Document not found")
        }

        sessionRepo.update(exchange)
        authTokenContext.authToken.appUser
            ?.let { auditService.logAction(document, DocumentAuditAction.UPDATE, it) }
            ?: auditService.logAction(document, DocumentAuditAction.UPDATE, actorEmail())
        return document
    }

    @Transactional
    fun uploadDocument(
        file: File?,
        extension: String?,
        exchangeId: String?,
        documentId: String?,
        encryptionMode: DocumentEncryptionMode?,
    ): Document
    {
        if (exchangeId == null) throw IllegalArgumentException("Session ID cannot be null")
        if (documentId == null) throw IllegalArgumentException("Document ID cannot be null")

        val exchange = locator.getExchange(exchangeId)
        ExchangeDocumentValidation.validateSessionMutability(exchange)
        val document = locator.getDocument(exchange, documentId)

        if (document.isDeleted)
        {
            throw ExchangeDocumentNotFoundException("Document not found")
        }

        ExchangeDocumentValidation.validateFileAndExtension(file, extension, document.restrictedType)

        val creator = authorizer.validateUserPermissions(exchange, ExchangeDocumentAuthorizer.DocumentAction.UPLOAD)
        val appUser = authTokenContext.authToken.appUser

        document.hash = documentContentHashService.sha256(file!!)
        document.type = DocumentType.fromFileExtension(extension!!)
        document.uploadDate = Timestamp.from(Instant.now())
        document.lastUpdatedBy = appUser
        sessionRepo.update(exchange)

        fileStorageService.uploadDocument(file, "${document.id}$extension")
        updateDocument(exchangeId, document)
        documentThumbnailService.scheduleGeneration(document)

        documentVersionService.recordUploadedFileAsVersion(
            document,
            file,
            creator,
            encryptionMode ?: DocumentEncryptionMode.INTERNAL,
        )

        appUser
            ?.let { auditService.logAction(document, DocumentAuditAction.UPLOAD, it) }
            ?: auditService.logAction(document, DocumentAuditAction.UPLOAD, actorEmail())

        if (appUser != null) notifier.sendUploadNotification(exchange, appUser, document)
        notifier.publishDocumentNotification(
            exchange = exchange,
            document = document,
            actorUserId = appUser?.id,
            preference = UserNotificationPreference.DOCUMENT_UPLOADED,
            type = "document.uploaded",
            title = "Document uploaded",
            action = "was uploaded in",
        )

        return document
    }

    @Transactional
    fun uploadNoAuthDocument(
        file: File?,
        extension: String?,
        exchangeId: String?,
        documentId: String?,
        encryptionMode: DocumentEncryptionMode?,
        noAuthAccessToken: String?,
    ): Document = noAuthDocumentService.uploadNoAuthDocument(
        file,
        extension,
        exchangeId,
        documentId,
        encryptionMode,
        noAuthAccessToken,
    )

    @Transactional
    fun downloadDocument(exchangeId: String, documentId: String): File =
        downloadService.downloadDocument(exchangeId, documentId)

    @Transactional
    fun downloadNoAuthSessionDocument(
        exchangeId: String?,
        documentId: String?,
        noAuthAccessToken: String?,
    ): File = noAuthDocumentService.downloadNoAuthSessionDocument(exchangeId, documentId, noAuthAccessToken)

    @Transactional
    fun downloadDocumentsAsZip(exchangeId: String, documentIds: List<String>): File =
        downloadService.downloadDocumentsAsZip(exchangeId, documentIds)

    fun getDocumentFilePreviewAsPdf(exchangeId: String, documentId: String): File =
        downloadService.getDocumentFilePreviewAsPdf(exchangeId, documentId)

    fun getDocumentThumbnail(exchangeId: String, documentId: String): DocumentThumbnailResult =
        downloadService.getDocumentThumbnail(exchangeId, documentId)

    fun getNoAuthDocumentThumbnail(
        exchangeId: String?,
        documentId: String?,
        noAuthAccessToken: String?,
    ): DocumentThumbnailResult =
        noAuthDocumentService.getNoAuthDocumentThumbnail(exchangeId, documentId, noAuthAccessToken)

    private fun actorEmail(): String
    {
        val token = authTokenContext.authToken
        val appUser = token.appUser
        if (appUser != null) return appUser.email
        return "application:${token.application?.id ?: "unknown"}"
    }

    private fun createDocument(title: String, documentType: DocumentType?, restrictedType: DocumentType?): Document
    {
        return Document().apply {
            this.title = title
            this.createdDate = Timestamp.from(Instant.now())
            this.updateDate = Timestamp.from(Instant.now())
            this.isDeleted = false
            this.type = documentType
            this.restrictedType = restrictedType
        }
    }
}

class DocumentPreviewConversionException(message: String) : RuntimeException(message)
