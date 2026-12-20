package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.extension.normalizeEmailOrNull
import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.exchange.ExchangeEmailDelivery
import com.docuhyphen.app.api.model.exchange.ExchangeInAppDelivery
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.organization.OrganizationGroupService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeAccessGrantNotifier @Inject constructor(
    private val appUserService: AppUserService,
    private val organizationGroupService: OrganizationGroupService,
    private val authTokenContext: AuthTokenContext,
    private val emailTemplateService: EmailTemplateService,
    private val exchangeNotificationDeliveryService: ExchangeNotificationDeliveryService,
    private val principalResolver: ExchangeAccessPrincipalResolver,
)
{
    fun scheduleAccessGrantedNotification(
        session: Exchange,
        kind: PrincipalKind,
        principalUuid: UUID,
        rawPrincipalId: String,
        trustedInvitation: Boolean,
    )
    {
        val appUsers = when (kind)
        {
            PrincipalKind.USER -> listOfNotNull(appUserService.getById(principalUuid))
            PrincipalKind.PRINCIPAL_GROUP ->
                (if (trustedInvitation)
                    organizationGroupService.activeOwnerOrManagerUserIds(principalUuid)
                else
                    organizationGroupService.activeUserIds(principalUuid))
                    .mapNotNull(appUserService::getById)

            else -> emptyList()
        }
        val externalEmail: String? = when (kind)
        {
            PrincipalKind.PARTICIPANT -> principalResolver.participantHeldBy(session, principalUuid)?.email
            else -> null
        }
        val fallbackEmail = externalEmail ?: rawPrincipalId.normalizeEmailOrNull()
        val hasTemporaryUsers = appUsers.any { it.isTemporary }
        if (appUsers.isEmpty() && fallbackEmail.isNullOrBlank())
        {
            return
        }
        val initiator = authTokenContext.authToken.appUser
        val initiatorName = initiator?.person?.let { "${it.firstName} ${it.lastName}" }
            ?: initiator?.email ?: "Someone"
        val sessionMessage = when
        {
            trustedInvitation -> "You have a trusted invitation that remains inactive until you accept."
            hasTemporaryUsers -> "Create your account to access this Exchange."
            else -> "You have been added to this Exchange."
        }
        val body = emailTemplateService.renderExchangeCreatedRecipientEmail(
            exchangeId = session.id.toString(),
            name = session.name.orEmpty(),
            initiatorName = initiatorName,
            initiatorOrganization = null,
            sessionMessage = sessionMessage,
            documents = session.documents.map { it.title },
            requireSignIn = trustedInvitation || hasTemporaryUsers,
            title = "Document Exchange invitation",
            introText = "You have been invited to access a Document Exchange from $initiatorName.",
        )
        val subject = when
        {
            trustedInvitation -> "Trusted Exchange invitation"
            else -> "Document Exchange invitation"
        }
        val emails = appUsers.map { appUser ->
            ExchangeEmailDelivery(
                to = appUser.email,
                subject = subject,
                body = body,
                preferenceAppUserId = appUser.id.takeUnless { appUser.isTemporary },
            )
        }.toMutableList()
        if (appUsers.isEmpty() && !fallbackEmail.isNullOrBlank())
        {
            emails += ExchangeEmailDelivery(
                to = fallbackEmail,
                subject = subject,
                body = body,
            )
        }
        val eventType = if (trustedInvitation)
            "exchange.recipient_invitation"
        else
            "exchange.access_granted"
        val title = if (trustedInvitation)
            "Trusted participant invitation"
        else
            "Exchange access granted"
        val message = if (trustedInvitation)
            "You were invited to access Exchange ${session.name.orEmpty().ifBlank { session.id.toString() }}."
        else
            "Exchange ${session.name.orEmpty().ifBlank { session.id.toString() }} was shared with you."
        exchangeNotificationDeliveryService.scheduleAfterCommit(
            exchangeId = session.id,
            exchangeStatus = session.status.name,
            emails = emails,
            inAppNotifications = appUsers.map { appUser ->
                ExchangeInAppDelivery(
                    appUserId = appUser.id,
                    type = eventType,
                    title = title,
                    message = message,
                    data = mapOf("exchangeId" to session.id.toString()),
                )
            },
            refreshAppUserIds = appUsers.mapTo(mutableSetOf()) { it.id },
        )
    }
}
