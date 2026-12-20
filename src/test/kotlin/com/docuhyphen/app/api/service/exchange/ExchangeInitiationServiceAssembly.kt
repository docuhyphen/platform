package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.AuthRateLimitService
import com.docuhyphen.app.api.service.auth.AuthenticationService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.communication.OtpService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.documentlibrary.DocumentLibraryService
import com.docuhyphen.app.api.service.fields.FieldsAccessContextFactory
import com.docuhyphen.app.api.service.fields.SchemaAssignmentService
import com.docuhyphen.app.api.service.identity.ExternalIdentityResolutionService
import com.docuhyphen.app.api.service.organization.OrganizationGroupService
import com.docuhyphen.app.api.service.organization.OrganizationService
import com.docuhyphen.app.api.service.storage.FileStorageService
import com.docuhyphen.app.api.service.user.AppUserService
import com.docuhyphen.app.api.service.variable.TemplateVariableInterpolator
import com.docuhyphen.app.api.service.workflow.WorkflowEngineService

fun assembleExchangeInitiationService(
    exchangeRepository: ExchangeRepository,
    appUserService: AppUserService,
    emailTemplateService: EmailTemplateService,
    otpService: OtpService,
    authTokenContext: AuthTokenContext,
    authorizationService: AuthorizationService,
    authorizationContextFactory: AuthorizationContextFactory,
    authenticationService: AuthenticationService,
    authRateLimitService: AuthRateLimitService,
    configurationService: ConfigurationService,
    authAuditService: AuthAuditService,
    shareService: ShareService,
    exchangeRecipientService: ExchangeRecipientService,
    exchangeRecipientAttestationService: ExchangeRecipientAttestationService,
    externalIdentityResolutionService: ExternalIdentityResolutionService,
    exchangeRecipientSelectionResolver: ExchangeRecipientSelectionResolver,
    organizationGroupService: OrganizationGroupService,
    workflowEngineService: WorkflowEngineService,
    organizationService: OrganizationService,
    templateVariableInterpolator: TemplateVariableInterpolator,
    documentLibraryService: DocumentLibraryService,
    fileStorageService: FileStorageService,
    documentContentHashService: DocumentContentHashService,
    documentThumbnailService: DocumentThumbnailService,
    schemaAssignmentService: SchemaAssignmentService,
    fieldsAccessContextFactory: FieldsAccessContextFactory,
    noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    exchangeNotificationDeliveryService: ExchangeNotificationDeliveryService,
    exchangeInitiationSubscriptionGuard: ExchangeInitiationSubscriptionGuard,
    blueprintInformationRequestStarter: ExchangeBlueprintInformationRequestStarter,
): ExchangeInitiationService = ExchangeInitiationService(
    exchangeRepository = exchangeRepository,
    authTokenContext = authTokenContext,
    blueprintInformationRequestStarter = blueprintInformationRequestStarter,
    admission = ExchangeInitiationAdmission(
        authTokenContext = authTokenContext,
        authorizationService = authorizationService,
        authorizationContextFactory = authorizationContextFactory,
        exchangeInitiationSubscriptionGuard = exchangeInitiationSubscriptionGuard,
        authRateLimitService = authRateLimitService,
        configurationService = configurationService,
        authAuditService = authAuditService,
    ),
    validator = ExchangeInitiationValidator(authenticationService),
    recipientResolver = ExchangeInitiationRecipientResolver(exchangeRecipientSelectionResolver),
    textResolver = ExchangeInitiationTextResolver(organizationService, templateVariableInterpolator),
    fieldsApplier = ExchangeInitiationFieldsApplier(schemaAssignmentService, fieldsAccessContextFactory),
    libraryDocumentCopier = ExchangeLibraryDocumentCopier(
        exchangeRepository = exchangeRepository,
        documentLibraryService = documentLibraryService,
        fileStorageService = fileStorageService,
        documentContentHashService = documentContentHashService,
        documentThumbnailService = documentThumbnailService,
    ),
    workflowRouter = ExchangeInitiationWorkflowRouter(
        exchangeRepository = exchangeRepository,
        authTokenContext = authTokenContext,
        organizationService = organizationService,
        workflowEngineService = workflowEngineService,
    ),
    shareGranter = ExchangeInitiationShareGranter(
        shareService = shareService,
        authTokenContext = authTokenContext,
        exchangeRecipientService = exchangeRecipientService,
        exchangeRecipientAttestationService = exchangeRecipientAttestationService,
        externalIdentityResolutionService = externalIdentityResolutionService,
    ),
    initiationNotifier = ExchangeInitiationNotifier(
        configurationService = configurationService,
        organizationGroupService = organizationGroupService,
        appUserService = appUserService,
        otpService = otpService,
        noAuthExchangeAccessTokenService = noAuthExchangeAccessTokenService,
        emailTemplateService = emailTemplateService,
        exchangeNotificationDeliveryService = exchangeNotificationDeliveryService,
    ),
    activationNotifier = ExchangeActivationNotifier(
        exchangeRepository = exchangeRepository,
        configurationService = configurationService,
        shareService = shareService,
        organizationGroupService = organizationGroupService,
        appUserService = appUserService,
        emailTemplateService = emailTemplateService,
        exchangeNotificationDeliveryService = exchangeNotificationDeliveryService,
    ),
)
