package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.audit.AuditOwnerScopeResolver
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.notification.InAppNotificationService
import com.docuhyphen.app.api.service.realtime.RealtimeEventService
import com.docuhyphen.app.api.service.storage.FileStorageService
import com.docuhyphen.app.api.service.user.AppUserService

fun assembleExchangeDocumentService(
    sessionRepo: ExchangeRepository,
    auditService: ExchangeDocumentAuditService,
    authTokenContext: AuthTokenContext,
    emailService: EmailService,
    emailTemplateService: EmailTemplateService,
    configurationService: ConfigurationService,
    fileStorageService: FileStorageService,
    documentContentHashService: DocumentContentHashService,
    documentThumbnailService: DocumentThumbnailService,
    documentPdfConversionService: DocumentPdfConversionService,
    inAppNotificationService: InAppNotificationService,
    realtimeEventService: RealtimeEventService,
    shareService: ShareService,
    appUserService: AppUserService,
    authorizationService: AuthorizationService,
    authorizationContextFactory: AuthorizationContextFactory,
    auditRecorder: AuditRecorder,
    auditOwnerScopeResolver: AuditOwnerScopeResolver,
    noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    noAuthExchangeAccessWindowService: NoAuthExchangeAccessWindowService,
    documentVersionService: ExchangeDocumentVersionService,
): ExchangeDocumentService
{
    val locator = ExchangeDocumentLocator(sessionRepo)
    val accessAudit = ExchangeDocumentAccessAuditRecorder(
        authTokenContext = authTokenContext,
        auditRecorder = auditRecorder,
        auditOwnerScopeResolver = auditOwnerScopeResolver,
    )
    val authorizer = ExchangeDocumentAuthorizer(
        authTokenContext = authTokenContext,
        authorizationService = authorizationService,
        authorizationContextFactory = authorizationContextFactory,
        accessAudit = accessAudit,
    )
    val notifier = ExchangeDocumentNotifier(
        realtimeEventService = realtimeEventService,
        inAppNotificationService = inAppNotificationService,
        shareService = shareService,
        appUserService = appUserService,
        emailService = emailService,
        emailTemplateService = emailTemplateService,
        configurationService = configurationService,
    )
    return ExchangeDocumentService(
        sessionRepo = sessionRepo,
        auditService = auditService,
        authTokenContext = authTokenContext,
        fileStorageService = fileStorageService,
        documentContentHashService = documentContentHashService,
        documentThumbnailService = documentThumbnailService,
        documentVersionService = documentVersionService,
        locator = locator,
        authorizer = authorizer,
        notifier = notifier,
        downloadService = ExchangeDocumentDownloadService(
            authTokenContext = authTokenContext,
            shareService = shareService,
            fileStorageService = fileStorageService,
            documentPdfConversionService = documentPdfConversionService,
            documentThumbnailService = documentThumbnailService,
            locator = locator,
            authorizer = authorizer,
            accessAudit = accessAudit,
        ),
        noAuthDocumentService = NoAuthExchangeDocumentService(
            sessionRepo = sessionRepo,
            auditService = auditService,
            fileStorageService = fileStorageService,
            documentContentHashService = documentContentHashService,
            documentThumbnailService = documentThumbnailService,
            shareService = shareService,
            noAuthExchangeAccessTokenService = noAuthExchangeAccessTokenService,
            noAuthExchangeAccessWindowService = noAuthExchangeAccessWindowService,
            documentVersionService = documentVersionService,
            locator = locator,
            notifier = notifier,
            accessAudit = accessAudit,
        ),
    )
}
