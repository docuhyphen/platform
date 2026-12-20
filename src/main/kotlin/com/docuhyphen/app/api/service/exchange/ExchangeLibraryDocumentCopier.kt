package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.Document
import com.docuhyphen.app.api.model.entity.DocumentType
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.documentlibrary.DocumentLibraryService
import com.docuhyphen.app.api.service.storage.FileStorageService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class ExchangeLibraryDocumentCopier @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val documentLibraryService: DocumentLibraryService,
    private val fileStorageService: FileStorageService,
    private val documentContentHashService: DocumentContentHashService,
    private val documentThumbnailService: DocumentThumbnailService,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeLibraryDocumentCopier::class.java)
    }

    fun copyLibraryFiles(savedExchange: Exchange, libraryFilesToCopy: List<Pair<Document, UUID>>)
    {
        libraryFilesToCopy.forEach { (document, libId) ->
            try
            {
                val libFile = documentLibraryService.resolveLibraryFileForBlueprintDocument(libId)
                if (libFile != null)
                {
                    val ext = libFile.name.substringAfterLast('.', "")
                    val storageKey = "${document.id}.$ext"
                    fileStorageService.uploadDocument(libFile, storageKey)
                    document.type = DocumentType.fromFileExtension(".$ext")
                    document.uploadDate = Timestamp.from(Instant.now())
                    document.hash = documentContentHashService.sha256(libFile)
                    exchangeRepository.update(savedExchange)
                    documentThumbnailService.scheduleGeneration(document)
                }
            }
            catch (e: Exception)
            {
                logger.warn(
                    "Failed to pre-populate Exchange document {} from library entry {}: {}",
                    document.id,
                    libId,
                    e.message
                )
            }
        }
    }
}
