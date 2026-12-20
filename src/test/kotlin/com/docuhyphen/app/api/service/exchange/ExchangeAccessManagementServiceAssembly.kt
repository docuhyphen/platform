package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.repository.exchange.ShareRepository
import com.docuhyphen.app.api.service.audit.AuditOwnerScopeResolver
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.communication.OtpService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.identity.ExternalIdentityResolutionService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import com.docuhyphen.app.api.service.organization.OrganizationExchangePolicyService
import com.docuhyphen.app.api.service.organization.OrganizationGroupService
import com.docuhyphen.app.api.service.user.AppUserService

@Suppress("UNUSED_PARAMETER")
fun assembleExchangeAccessManagementService(
    exchangeRepository: ExchangeRepository,
    shareRepository: ShareRepository,
    shareService: ShareService,
    shareQueryService: ShareQueryService,
    appUserService: AppUserService,
    externalParticipants: ExternalParticipantService,
    organizationGroupService: OrganizationGroupService,
    exchangeRecipientService: ExchangeRecipientService,
    exchangeRecipientSelectionResolver: ExchangeRecipientSelectionResolver,
    exchangeRecipientAttestationService: ExchangeRecipientAttestationService,
    externalIdentityResolutionService: ExternalIdentityResolutionService,
    authTokenContext: AuthTokenContext,
    authorizationService: AuthorizationService,
    authorizationContextFactory: AuthorizationContextFactory,
    organizationExchangePolicyService: OrganizationExchangePolicyService,
    emailTemplateService: EmailTemplateService,
    otpService: OtpService,
    noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    configurationService: ConfigurationService,
    auditRecorder: AuditRecorder,
    auditOwnerScopeResolver: AuditOwnerScopeResolver,
    exchangeNotificationDeliveryService: ExchangeNotificationDeliveryService,
    exchangeFeatureSubscriptionGuard: ExchangeFeatureSubscriptionGuard,
    requestParentLifecycle: InformationRequestParentLifecycleService,
): ExchangeAccessManagementService
{
    val guard = ExchangeAccessManagementGuard(
        exchangeRepository = exchangeRepository,
        shareRepository = shareRepository,
        authTokenContext = authTokenContext,
        authorizationService = authorizationService,
        authorizationContextFactory = authorizationContextFactory,
        auditRecorder = auditRecorder,
        auditOwnerScopeResolver = auditOwnerScopeResolver,
    )
    val principalResolver = ExchangeAccessPrincipalResolver(
        appUserService = appUserService,
        externalParticipants = externalParticipants,
        organizationGroupService = organizationGroupService,
    )
    val trustedSelectionResolver = ExchangeTrustedSelectionResolver(exchangeRecipientSelectionResolver)
    val accessGrantNotifier = ExchangeAccessGrantNotifier(
        appUserService = appUserService,
        organizationGroupService = organizationGroupService,
        authTokenContext = authTokenContext,
        emailTemplateService = emailTemplateService,
        exchangeNotificationDeliveryService = exchangeNotificationDeliveryService,
        principalResolver = principalResolver,
    )
    return ExchangeAccessManagementService(
        shareService = shareService,
        shareQueryService = shareQueryService,
        exchangeRecipientService = exchangeRecipientService,
        authTokenContext = authTokenContext,
        exchangeFeatureSubscriptionGuard = exchangeFeatureSubscriptionGuard,
        guard = guard,
        principalResolver = principalResolver,
        sharingPolicy = ExchangeAccessSharingPolicy(
            organizationExchangePolicyService = organizationExchangePolicyService,
            organizationGroupService = organizationGroupService,
            appUserService = appUserService,
        ),
        accessGrantNotifier = accessGrantNotifier,
        trustedParticipantInvitations = ExchangeTrustedParticipantInvitationService(
            shareService = shareService,
            shareQueryService = shareQueryService,
            exchangeRecipientService = exchangeRecipientService,
            exchangeRecipientAttestationService = exchangeRecipientAttestationService,
            externalIdentityResolutionService = externalIdentityResolutionService,
            authTokenContext = authTokenContext,
            exchangeFeatureSubscriptionGuard = exchangeFeatureSubscriptionGuard,
            guard = guard,
            trustedSelectionResolver = trustedSelectionResolver,
            accessGrantNotifier = accessGrantNotifier,
        ),
        primaryRecipientReplacement = ExchangePrimaryRecipientReplacementService(
            exchangeRepository = exchangeRepository,
            shareService = shareService,
            shareQueryService = shareQueryService,
            exchangeRecipientService = exchangeRecipientService,
            exchangeRecipientAttestationService = exchangeRecipientAttestationService,
            externalIdentityResolutionService = externalIdentityResolutionService,
            authTokenContext = authTokenContext,
            authorizationContextFactory = authorizationContextFactory,
            requestParentLifecycle = requestParentLifecycle,
            guard = guard,
            trustedSelectionResolver = trustedSelectionResolver,
            accessGrantNotifier = accessGrantNotifier,
        ),
        noAuthInvitationResender = ExchangeNoAuthInvitationResender(
            exchangeRepository = exchangeRepository,
            shareService = shareService,
            appUserService = appUserService,
            exchangeRecipientService = exchangeRecipientService,
            emailTemplateService = emailTemplateService,
            otpService = otpService,
            noAuthExchangeAccessTokenService = noAuthExchangeAccessTokenService,
            exchangeNotificationDeliveryService = exchangeNotificationDeliveryService,
            guard = guard,
        ),
    )
}
