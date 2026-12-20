package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.ShareConstraints
import com.docuhyphen.app.api.model.dto.DocumentThumbnailResult
import com.docuhyphen.app.api.model.entity.Document
import com.docuhyphen.app.api.model.entity.DocumentType
import com.docuhyphen.app.api.service.audit.catalog.AuditActorKind
import com.docuhyphen.app.api.service.audit.catalog.AuditEventType
import com.docuhyphen.app.api.service.storage.FileStorageService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.io.File

@ApplicationScoped
class ExchangeDocumentDownloadService @Inject constructor(
    private val authTokenContext: AuthTokenContext,
    private val shareService: ShareService,
    private val fileStorageService: FileStorageService,
    private val documentPdfConversionService: DocumentPdfConversionService,
    private val documentThumbnailService: DocumentThumbnailService,
    private val locator: ExchangeDocumentLocator,
    private val authorizer: ExchangeDocumentAuthorizer,
    private val accessAudit: ExchangeDocumentAccessAuditRecorder,
)
{
    fun downloadDocument(exchangeId: String, documentId: String): File
    {
        val exchange = locator.getExchange(exchangeId)
        authorizer.validateDownloadPermission(exchange)
        val document = locator.getDocument(exchange, documentId)

        val constraintsJson = shareService.recipientConstraintsJson(exchange.id)
        authorizer.validateDownloadFormat(document, constraintsJson)

        val fileKey = "${document.id}${DocumentType.toFileExtension(document.type!!)}"
        accessAudit.recordDocumentAccessEvent(
            eventType = AuditEventType.DOCUMENT_DOWNLOAD,
            document = document,
            exchange = exchange,
            actorKind = AuditActorKind.HUMAN,
            actorId = authTokenContext.authToken.appUser?.id,
        )
        return fileStorageService.downloadDocument(fileKey)
    }

    fun downloadDocumentsAsZip(exchangeId: String, documentIds: List<String>): File
    {
        val exchange = locator.getExchange(exchangeId)
        authorizer.validateDownloadPermission(exchange)
        val documents = documentIds.map { locator.getDocument(exchange, it) }

        val constraintsJson = shareService.recipientConstraintsJson(exchange.id)
        val allowedFormats = ShareConstraints.parse(constraintsJson)?.allowedDownloadFormats

        accessAudit.recordZipExportEvent(exchange, documents)

        if (allowedFormats == null)
        {
            val fileKeys = documents.map { "${it.id}${DocumentType.toFileExtension(it.type!!)}" }
            return fileStorageService.downloadDocumentsAsZip(fileKeys)
        }

        return buildZipRespectingFormats(exchangeId, documents, allowedFormats)
    }

    private fun buildZipRespectingFormats(
        exchangeId: String,
        documents: List<Document>,
        allowedFormats: List<String>,
    ): File
    {
        val tempZip = File.createTempFile("documents-", ".zip")
        val tempFiles = mutableListOf<File>()

        try
        {
            java.util.zip.ZipOutputStream(tempZip.outputStream()).use { zos ->
                for (document in documents)
                {
                    val docType = document.type?.name
                    if (docType != null && docType in allowedFormats)
                    {
                        val fileKey = "${document.id}${DocumentType.toFileExtension(document.type!!)}"
                        val file = fileStorageService.downloadDocument(fileKey)
                        tempFiles.add(file)
                        val entryName =
                            "${document.title ?: document.id}${DocumentType.toFileExtension(document.type!!)}"
                        zos.putNextEntry(java.util.zip.ZipEntry(entryName))
                        file.inputStream().use { it.copyTo(zos) }
                        zos.closeEntry()
                    }
                    else
                    {
                        val pdfFile = getDocumentFilePreviewAsPdf(exchangeId, document.id.toString())
                        tempFiles.add(pdfFile)
                        val entryName = "${document.title ?: document.id}.pdf"
                        zos.putNextEntry(java.util.zip.ZipEntry(entryName))
                        pdfFile.inputStream().use { it.copyTo(zos) }
                        zos.closeEntry()
                    }
                }
            }
        }
        finally
        {
            tempFiles.forEach { runCatching { it.delete() } }
        }

        return tempZip
    }

    fun getDocumentFilePreviewAsPdf(exchangeId: String, documentId: String): File
    {
        val exchange = locator.getExchange(exchangeId)
        authorizer.validateViewPermission(exchange)
        val document = locator.getDocument(exchange, documentId)

        val fileKey = "${document.id}${DocumentType.toFileExtension(document.type!!)}"
        val originalFile = fileStorageService.downloadDocument(fileKey)

        val actorId = authTokenContext.authToken.appUser?.id
        accessAudit.recordDocumentAccessEvent(
            eventType = AuditEventType.DOCUMENT_VIEW,
            document = document,
            exchange = exchange,
            actorKind = AuditActorKind.HUMAN,
            actorId = actorId,
        )
        accessAudit.recordDocumentAccessEvent(
            eventType = AuditEventType.DOCUMENT_PREVIEW,
            document = document,
            exchange = exchange,
            actorKind = AuditActorKind.HUMAN,
            actorId = actorId,
        )

        return documentPdfConversionService.convert(originalFile)
    }

    fun getDocumentThumbnail(exchangeId: String, documentId: String): DocumentThumbnailResult
    {
        val exchange = locator.getExchange(exchangeId)
        authorizer.validateViewPermission(exchange)
        val document = locator.getDocument(exchange, documentId)
        return documentThumbnailService.getOrGenerate(document)
    }
}
