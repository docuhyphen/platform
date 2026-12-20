package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.resource.model.ExchangeInitiationDto
import com.docuhyphen.app.api.resource.model.ExchangeRecipientSelectionRequest
import com.docuhyphen.app.api.resource.model.ExternalEmailRecipientSelectionRequest
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.AuthRateLimitService
import com.docuhyphen.app.api.service.auth.RevocationReasonCode
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.config.ConfigurationService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import com.docuhyphen.app.api.model.auth.authz.Decision as AuthorizationDecision

@ApplicationScoped
class ExchangeInitiationAdmission @Inject constructor(
    private val authTokenContext: AuthTokenContext,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val exchangeInitiationSubscriptionGuard: ExchangeInitiationSubscriptionGuard,
    private val authRateLimitService: AuthRateLimitService,
    private val configurationService: ConfigurationService,
    private val authAuditService: AuthAuditService,
)
{
    fun admit(initiator: AppUser, sessionInitiationDto: ExchangeInitiationDto): ExchangeRecipientSelectionRequest
    {
        authorizeActiveOrganizationInitiation()
        val primarySelectionRequest = sessionInitiationDto.primaryRecipient
            ?: throw IllegalArgumentException("Primary recipient is required")

        exchangeInitiationSubscriptionGuard.enforceInitiation(
            initiatorId = initiator.id,
            activeOrganizationId = authTokenContext.activeOrganizationId,
            additionalParticipants = sessionInitiationDto.participants.size,
            recipientConstraintsJson = sessionInitiationDto.recipientConstraintsJson,
        )

        if (primarySelectionRequest is ExternalEmailRecipientSelectionRequest)
        {
            val limited = authRateLimitService.isLimited(
                key = "directory:recipient-resolve:${initiator.id}",
                maxPerMinute = configurationService.getAuthRateLimitLookupPerMinute(),
            )
            if (limited)
            {
                authAuditService.emit(
                    action = "RECIPIENT_RESOLVE",
                    outcome = "DENY",
                    reasonCode = RevocationReasonCode.SECURITY_POLICY,
                    actorId = initiator.id,
                )
                throw IllegalArgumentException("Too many recipient lookup requests. Please try again later.")
            }
        }

        return primarySelectionRequest
    }

    private fun authorizeActiveOrganizationInitiation()
    {
        val activeOrganizationId = authTokenContext.activeOrganizationId ?: return
        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw ForbiddenException("Authentication is required to initiate an Exchange")
        val decision = authorizationService.authorize(
            principal = principal,
            action = Action.EXCHANGE_INITIATE,
            resource = ResourceRef.organization(activeOrganizationId),
            context = authorizationContextFactory.currentContext(),
        )
        if (decision is AuthorizationDecision.Deny)
        {
            throw ForbiddenException("Not authorized to initiate an Exchange for the active organization")
        }
    }
}
