package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.repository.exchange.ExternalParticipantRepository
import com.docuhyphen.app.api.repository.exchange.ShareRepository
import com.docuhyphen.app.api.service.audit.AuditOwnerScopeResolver
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.communication.OtpService
import com.docuhyphen.app.api.service.contactdetails.UserContactService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestExchangeCompletionService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import com.docuhyphen.app.api.service.organization.PrincipalGroupLookupService
import com.docuhyphen.app.api.service.realtime.RealtimeEventService
import com.docuhyphen.app.api.service.user.AppUserService
import com.docuhyphen.app.api.service.workflow.WorkflowEngineService
import com.docuhyphen.app.api.service.workflow.WorkflowInstanceLookupService
import com.docuhyphen.app.api.service.workflow.WorkflowStepInstanceLookupService

fun assembleExchangeUpdateService(
    exchangeRepository: ExchangeRepository,
    emailService: EmailService,
    emailTemplateService: EmailTemplateService,
    realtimeEventService: RealtimeEventService,
    otpService: OtpService,
    userContactService: UserContactService,
    shareService: ShareService,
    exchangeRecipientService: ExchangeRecipientService,
    externalParticipantRepository: ExternalParticipantRepository,
    principalGroupLookupService: PrincipalGroupLookupService,
    shareRepository: ShareRepository,
    appUserService: AppUserService,
    workflowInstanceLookupService: WorkflowInstanceLookupService,
    workflowStepInstanceLookupService: WorkflowStepInstanceLookupService,
    workflowEngineService: WorkflowEngineService,
    authTokenContext: AuthTokenContext,
    authorizationService: AuthorizationService,
    authorizationContextFactory: AuthorizationContextFactory,
    auditRecorder: AuditRecorder,
    auditOwnerScopeResolver: AuditOwnerScopeResolver,
    noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    noAuthExchangeAccessWindowService: NoAuthExchangeAccessWindowService,
    lifecycleNotificationService: ExchangeLifecycleNotificationService,
    documentThumbnailService: DocumentThumbnailService,
    requestParentLifecycle: InformationRequestParentLifecycleService,
    requestCompletion: InformationRequestExchangeCompletionService,
    endingIntents: ExchangeEndingIntentService,
    lifecycleAudit: ExchangeLifecycleAudit = ExchangeLifecycleAudit(auditRecorder, auditOwnerScopeResolver),
): ExchangeUpdateService
{
    val recipientContacts = ExchangeRecipientContactResolver(
        shareService = shareService,
        shareRepository = shareRepository,
        externalParticipantRepository = externalParticipantRepository,
        principalGroupLookupService = principalGroupLookupService,
        appUserService = appUserService,
    )
    val statusChangeNotifier = ExchangeStatusChangeNotifier(
        emailService = emailService,
        emailTemplateService = emailTemplateService,
        realtimeEventService = realtimeEventService,
        shareService = shareService,
        lifecycleNotificationService = lifecycleNotificationService,
        recipientContacts = recipientContacts,
    )
    val acceptanceContacts = ExchangeAcceptanceContactRecorder(
        shareRepository = shareRepository,
        shareService = shareService,
        appUserService = appUserService,
        userContactService = userContactService,
    )
    val recipientOtpService = ExchangeRecipientOtpService(
        exchangeRepository = exchangeRepository,
        otpService = otpService,
        noAuthExchangeAccessTokenService = noAuthExchangeAccessTokenService,
        authorizationService = authorizationService,
        authorizationContextFactory = authorizationContextFactory,
        emailTemplateService = emailTemplateService,
        emailService = emailService,
        recipientContacts = recipientContacts,
        otpLockout = ExchangeRecipientOtpLockout(),
    )
    return ExchangeUpdateService(
        exchangeRepository = exchangeRepository,
        authorizationService = authorizationService,
        authorizationContextFactory = authorizationContextFactory,
        noAuthExchangeAccessWindowService = noAuthExchangeAccessWindowService,
        requestParentLifecycle = requestParentLifecycle,
        statusChanges = ExchangeStatusChangeService(
            exchangeRepository = exchangeRepository,
            authTokenContext = authTokenContext,
            exchangeRecipientService = exchangeRecipientService,
            shareService = shareService,
            workflowInstanceLookupService = workflowInstanceLookupService,
            workflowStepInstanceLookupService = workflowStepInstanceLookupService,
            workflowEngineService = workflowEngineService,
            requestParentLifecycle = requestParentLifecycle,
            requestCompletion = requestCompletion,
            endingIntents = endingIntents,
            lifecycleAudit = lifecycleAudit,
            statusChangeNotifier = statusChangeNotifier,
        ),
        recipientConstraints = ExchangeRecipientConstraintsUpdater(shareService),
        statusChangeNotifier = statusChangeNotifier,
        acceptanceContacts = acceptanceContacts,
        rescindService = ExchangeRescindService(
            exchangeRepository = exchangeRepository,
            authTokenContext = authTokenContext,
            authorizationService = authorizationService,
            authorizationContextFactory = authorizationContextFactory,
            requestParentLifecycle = requestParentLifecycle,
            auditRecorder = auditRecorder,
            auditOwnerScopeResolver = auditOwnerScopeResolver,
            workflowInstanceLookupService = workflowInstanceLookupService,
            workflowEngineService = workflowEngineService,
            shareService = shareService,
            statusChangeNotifier = statusChangeNotifier,
        ),
        deletionService = ExchangeDeletionService(
            exchangeRepository = exchangeRepository,
            authTokenContext = authTokenContext,
            authorizationService = authorizationService,
            authorizationContextFactory = authorizationContextFactory,
            requestParentLifecycle = requestParentLifecycle,
            documentThumbnailService = documentThumbnailService,
            workflowInstanceLookupService = workflowInstanceLookupService,
            workflowEngineService = workflowEngineService,
            shareService = shareService,
            auditRecorder = auditRecorder,
            auditOwnerScopeResolver = auditOwnerScopeResolver,
        ),
        noAuthDecisionService = NoAuthExchangeDecisionService(
            exchangeRepository = exchangeRepository,
            noAuthExchangeAccessTokenService = noAuthExchangeAccessTokenService,
            noAuthExchangeAccessWindowService = noAuthExchangeAccessWindowService,
            recipientOtpService = recipientOtpService,
            exchangeRecipientService = exchangeRecipientService,
            shareService = shareService,
            workflowInstanceLookupService = workflowInstanceLookupService,
            workflowStepInstanceLookupService = workflowStepInstanceLookupService,
            workflowEngineService = workflowEngineService,
            requestParentLifecycle = requestParentLifecycle,
            lifecycleAudit = lifecycleAudit,
            statusChangeNotifier = statusChangeNotifier,
            acceptanceContacts = acceptanceContacts,
        ),
        recipientOtpService = recipientOtpService,
    )
}
