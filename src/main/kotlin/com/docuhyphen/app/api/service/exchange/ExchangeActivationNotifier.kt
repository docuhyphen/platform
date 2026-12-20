package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.exchange.ExchangeEmailDelivery
import com.docuhyphen.app.api.model.exchange.ExchangeInAppDelivery
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.organization.OrganizationGroupService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeActivationNotifier @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val configurationService: ConfigurationService,
    private val shareService: ShareService,
    private val organizationGroupService: OrganizationGroupService,
    private val appUserService: AppUserService,
    private val emailTemplateService: EmailTemplateService,
    private val exchangeNotificationDeliveryService: ExchangeNotificationDeliveryService,
)
{
    fun notifyRecipientOnActivation(exchangeId: UUID)
    {
        val exchange = exchangeRepository.findById(exchangeId) ?: return
        val initiator = exchange.initiator ?: return
        val initiatorName = initiator.person?.let { "${it.firstName} ${it.lastName}" } ?: initiator.email
        val documentTitles = exchange.documents.map { it.title }
        val subjectTitle = configurationService.emailSubjectTitle

        val recipientGroupId = shareService.primaryRecipientGroupId(exchangeId)
        val recipientUserId = if (recipientGroupId == null) shareService.primaryRecipientUserId(exchangeId) else null

        val recipientAppUsers: List<AppUser> = when
        {
            recipientGroupId != null ->
                organizationGroupService.activeUserIds(recipientGroupId)
                    .mapNotNull(appUserService::getById)
                    .filter { it.id != initiator.id }

            recipientUserId != null ->
                appUserService.getById(recipientUserId)
                    ?.let { listOf(it) }
                    ?: emptyList()

            else -> emptyList()
        }

        val body = emailTemplateService.renderExchangeCreatedRecipientEmail(
            exchangeId = exchangeId.toString(),
            name = exchange.name.orEmpty(),
            initiatorName = initiatorName,
            initiatorOrganization = null,
            sessionMessage = exchange.initialShareMessage,
            documents = documentTitles,
            requireSignIn = false,
        )
        val emails = recipientAppUsers
            .filter { it.settings?.notifyShareStart != false }
            .mapNotNull { appUser ->
                appUser.email.let { email ->
                    ExchangeEmailDelivery(
                        to = email,
                        subject = "$subjectTitle | Exchange request from $initiatorName",
                        body = body,
                        preferenceAppUserId = appUser.id,
                    )
                }
            }
        val notificationAppUserIds = shareService.recipientUserIds(exchangeId)
            .filterNot { it == initiator.id }
            .toSet()
        val exchangeLabel = exchange.name?.takeIf { it.isNotBlank() } ?: "Exchange"
        val inAppNotifications = notificationAppUserIds.map { appUserId ->
            ExchangeInAppDelivery(
                appUserId = appUserId,
                type = "exchange.initiated",
                title = "Exchange initiated",
                message = "A new Exchange, $exchangeLabel, was shared with you.",
                data = mapOf("exchangeId" to exchangeId.toString()),
            )
        }
        exchangeNotificationDeliveryService.scheduleAfterCommit(
            exchangeId = exchangeId,
            exchangeStatus = exchange.status.name,
            emails = emails,
            inAppNotifications = inAppNotifications,
            refreshAppUserIds = notificationAppUserIds,
        )
    }
}
