package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.audit.AuditCaptureResult
import com.docuhyphen.app.api.model.audit.AuditEventDraft
import com.docuhyphen.app.api.model.audit.AuditOwnerScope
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.audit.AuditOwnerScopeResolver
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.audit.catalog.AuditActorKind
import com.docuhyphen.app.api.service.audit.catalog.AuditEventType
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.realtime.RealtimeEventService
import com.docuhyphen.app.api.service.storage.FileStorageService
import com.docuhyphen.app.api.service.user.AppUserService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.io.File
import java.util.*

class ExchangeDocumentServiceAuditTest
{
    private val exchangeId = UUID.randomUUID()
    private val documentId = UUID.randomUUID()
    private val actorId = UUID.randomUUID()
    private val orgId = UUID.randomUUID()

    private fun exchange() = Exchange().apply {
        id = exchangeId
        ownerOrganizationId = orgId
    }

    private fun document() = Document().apply {
        id = documentId
        title = "Contract.pdf"
        type = DocumentType.PDF
    }

    private fun service(
        auditRecorder: AuditRecorder,
        exchangeRepository: ExchangeRepository,
        shareService: ShareService = mock(),
        fileStorageService: FileStorageService = mock(),
        auditOwnerScopeResolver: AuditOwnerScopeResolver = mock<AuditOwnerScopeResolver>().also {
            whenever(it.resolve(any(), any())).thenReturn(AuditOwnerScope.Platform)
        },
    ): ExchangeDocumentService
    {
        val authTokenContext = AuthTokenContext()
        authTokenContext.authToken = AuthToken().apply {
            appUser = AppUser().apply { id = actorId }
        }

        val authorizationService = mock<AuthorizationService>()
        whenever(authorizationService.authorize(any(), any(), any(), any())).thenReturn(Decision.Allow())
        val authorizationContextFactory = mock<AuthorizationContextFactory>()

        return assembleExchangeDocumentService(
            sessionRepo = exchangeRepository,
            auditService = mock(),
            authTokenContext = authTokenContext,
            emailService = mock<EmailService>(),
            emailTemplateService = mock<EmailTemplateService>(),
            configurationService = mock<ConfigurationService>(),
            fileStorageService = fileStorageService,
            documentContentHashService = mock(),
            documentThumbnailService = mock(),
            documentPdfConversionService = mock(),
            inAppNotificationService = mock(),
            realtimeEventService = mock<RealtimeEventService>(),
            shareService = shareService,
            appUserService = mock<AppUserService>(),
            authorizationService = authorizationService,
            authorizationContextFactory = authorizationContextFactory,
            auditRecorder = auditRecorder,
            auditOwnerScopeResolver = auditOwnerScopeResolver,
            noAuthExchangeAccessTokenService = mock(),
            noAuthExchangeAccessWindowService = mock(),
            documentVersionService = mock(),
        )
    }

    @Test
    fun `downloadDocument records exactly one DOCUMENT_DOWNLOAD event with HUMAN actor kind`()
    {
        val auditRecorder = mock<AuditRecorder>()
        whenever(auditRecorder.record(any())).thenReturn(AuditCaptureResult.Captured(UUID.randomUUID(), UUID.randomUUID()))

        val exchangeRepository = mock<ExchangeRepository>()
        whenever(exchangeRepository.findById(exchangeId)).thenReturn(exchange())
        whenever(exchangeRepository.findDocumentBySessionIdAndDocumentId(exchangeId, documentId)).thenReturn(document())

        val fileStorageService = mock<FileStorageService>()
        whenever(fileStorageService.downloadDocument(any())).thenReturn(File("dummy"))

        val service = service(auditRecorder, exchangeRepository, fileStorageService = fileStorageService)

        service.downloadDocument(exchangeId.toString(), documentId.toString())

        val captor = argumentCaptor<AuditEventDraft>()
        verify(auditRecorder).record(captor.capture())
        assertEquals(AuditEventType.DOCUMENT_DOWNLOAD.key, captor.firstValue.eventTypeKey)
        assertEquals(ResourceType.DOCUMENT.name, captor.firstValue.targetType)
        assertEquals(documentId.toString(), captor.firstValue.targetId)
        assertEquals(AuditActorKind.HUMAN, captor.firstValue.actorKind)
        assertEquals(actorId, captor.firstValue.actorId)
    }

    @Test
    fun `downloadDocument resolves the owner through AuditOwnerScopeResolver rather than a live organization check`()
    {
        val auditRecorder = mock<AuditRecorder>()
        whenever(auditRecorder.record(any())).thenReturn(
            AuditCaptureResult.Captured(
                UUID.randomUUID(),
                UUID.randomUUID()
            )
        )

        val exchangeRepository = mock<ExchangeRepository>()
        whenever(exchangeRepository.findById(exchangeId)).thenReturn(exchange())
        whenever(exchangeRepository.findDocumentBySessionIdAndDocumentId(exchangeId, documentId)).thenReturn(document())

        val fileStorageService = mock<FileStorageService>()
        whenever(fileStorageService.downloadDocument(any())).thenReturn(File("dummy"))

        val ownerUserId = UUID.randomUUID()
        val auditOwnerScopeResolver = mock<AuditOwnerScopeResolver>()
        whenever(auditOwnerScopeResolver.resolve(ResourceType.EXCHANGE, exchangeId))
            .thenReturn(AuditOwnerScope.Personal(ownerUserId))

        val service = service(
            auditRecorder,
            exchangeRepository,
            fileStorageService = fileStorageService,
            auditOwnerScopeResolver = auditOwnerScopeResolver,
        )

        service.downloadDocument(exchangeId.toString(), documentId.toString())

        val captor = argumentCaptor<AuditEventDraft>()
        verify(auditRecorder).record(captor.capture())
        assertEquals(AuditOwnerScope.Personal(ownerUserId), captor.firstValue.owner)
    }

    @Test
    fun `downloadDocument still returns the file when AuditRecorder throws`()
    {
        val auditRecorder = mock<AuditRecorder>()
        whenever(auditRecorder.record(any()))
            .thenThrow(com.docuhyphen.app.api.service.audit.AuditCaptureFailedException("boom", null))

        val exchangeRepository = mock<ExchangeRepository>()
        whenever(exchangeRepository.findById(exchangeId)).thenReturn(exchange())
        whenever(exchangeRepository.findDocumentBySessionIdAndDocumentId(exchangeId, documentId)).thenReturn(document())

        val expectedFile = File("dummy")
        val fileStorageService = mock<FileStorageService>()
        whenever(fileStorageService.downloadDocument(any())).thenReturn(expectedFile)

        val service = service(auditRecorder, exchangeRepository, fileStorageService = fileStorageService)

        val result = service.downloadDocument(exchangeId.toString(), documentId.toString())

        assertEquals(expectedFile, result)
        verify(auditRecorder).record(any())
    }
}
