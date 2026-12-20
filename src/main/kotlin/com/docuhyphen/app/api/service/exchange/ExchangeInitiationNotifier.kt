package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.entity.ExchangeRecipientType.EMAIL
import com.docuhyphen.app.api.model.entity.ExchangeRecipientType.GROUP
import com.docuhyphen.app.api.model.exchange.ExchangeEmailDelivery
import com.docuhyphen.app.api.model.exchange.ExchangeInAppDelivery
import com.docuhyphen.app.api.model.exchange.ExchangeResolvedParticipant
import com.docuhyphen.app.api.resource.model.ExternalEmailRecipientSelectionRequest
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.communication.OtpService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.organization.OrganizationGroupService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class ExchangeInitiationNotifier @Inject constructor(
    private val configurationService: ConfigurationService,
    private val organizationGroupService: OrganizationGroupService,
    private val appUserService: AppUserService,
    private val otpService: OtpService,
    private val noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    private val emailTemplateService: EmailTemplateService,
    private val exchangeNotificationDeliveryService: ExchangeNotificationDeliveryService,
)
{
    internal fun scheduleNotificationsAfterCommit(
        exchange: Exchange,
        initiator: AppUser,
        primarySelectionType: ExchangeRecipientSelectionType,
        recipientType: ExchangeRecipientType,
        recipientAppUser: AppUser?,
        recipientGroupId: UUID?,
        participants: List<ExchangeResolvedParticipant>,
        externalEmailSelection: ExternalEmailRecipientSelectionRequest?,
        draftApprovalPending: Boolean,
        recipientNeedsApproval: Boolean,
    )
    {
        val initiatorName = listOfNotNull(
            initiator.person?.firstName?.trim()?.takeIf { it.isNotBlank() },
            initiator.person?.lastName?.trim()?.takeIf { it.isNotBlank() },
        ).joinToString(" ").ifBlank { initiator.email }
        val documentTitles = exchange.documents.map { it.title }
        val exchangeIdStr = exchange.id.toString()
        val subjectTitle = configurationService.emailSubjectTitle
        val trustedPrimary = primarySelectionType == ExchangeRecipientSelectionType.TRUSTED_PERSON ||
                primarySelectionType == ExchangeRecipientSelectionType.TRUSTED_GROUP
        val notifyPrimary = !draftApprovalPending && (trustedPrimary || !recipientNeedsApproval)
        val primaryAudience = if (notifyPrimary)
            notificationAudience(
                selectionType = primarySelectionType,
                principalKind = if (recipientType == GROUP) PrincipalKind.PRINCIPAL_GROUP else PrincipalKind.USER,
                principalId = recipientGroupId ?: recipientAppUser?.id,
            ).filter { it.id != initiator.id }
        else
            emptyList()
        val trustedParticipantAudience = participants
            .filter {
                it.selection.selectionType == ExchangeRecipientSelectionType.TRUSTED_PERSON ||
                        it.selection.selectionType == ExchangeRecipientSelectionType.TRUSTED_GROUP
            }
            .flatMap { participant ->
                notificationAudience(
                    selectionType = participant.selection.selectionType,
                    principalKind = participant.selection.principalKind,
                    principalId = participant.selection.principalId,
                )
            }
            .filter { it.id != initiator.id }
            .distinctBy { it.id }
        val ordinaryParticipantAudience = participants
            .filterNot {
                it.selection.selectionType == ExchangeRecipientSelectionType.TRUSTED_PERSON ||
                        it.selection.selectionType == ExchangeRecipientSelectionType.TRUSTED_GROUP
            }
            .flatMap { participant ->
                notificationAudience(
                    selectionType = participant.selection.selectionType,
                    principalKind = participant.selection.principalKind,
                    principalId = participant.selection.principalId,
                )
            }
            .filter { it.id != initiator.id }
            .distinctBy { it.id }

        val recipientLabel = when (recipientType)
        {
            GROUP -> recipientGroupId?.let { organizationGroupService.getById(it.toString())?.name }
                ?.let { "Group: $it" } ?: "Group"

            else -> recipientPersonLabel(recipientAppUser, externalEmailSelection)
        }

        val requireSignInForRecipient = recipientType == EMAIL &&
                recipientAppUser?.isTemporary == true &&
                exchange.requireRecipientSignIn

        val isNoAuthTempRecipient = recipientType == EMAIL &&
                recipientAppUser?.isTemporary == true &&
                !exchange.requireRecipientSignIn
        val emails = mutableListOf<ExchangeEmailDelivery>()

        if (notifyPrimary)
        {
            if (isNoAuthTempRecipient)
            {
                val recipientEmailAddr = recipientAppUser.email
                if (!recipientEmailAddr.isNullOrBlank())
                {
                    val otp = otpService.generateEmailOtp()
                    val accessToken = noAuthExchangeAccessTokenService.issue(exchange)
                    val validityDays = exchange.noAuthAccessValidityDays.toLong()
                    exchange.recipientOtpHash = otpService.hashOtp(otp)
                    exchange.recipientOtpExpiry = Timestamp.from(
                        Instant.now().plusSeconds(validityDays * 24 * 3600),
                    )
                    val expiryLabel = if (validityDays == 1L) "1 day" else "$validityDays days"
                    val rendered = emailTemplateService.renderExchangeCreatedNoAuthRecipientEmail(
                        exchangeId = exchangeIdStr,
                        name = exchange.name.orEmpty(),
                        initiatorName = initiatorName,
                        initiatorOrganization = null,
                        sessionMessage = exchange.initialShareMessage,
                        documents = documentTitles,
                        otp = otp,
                        accessToken = accessToken,
                        expiryLabel = expiryLabel,
                    )
                    emails += ExchangeEmailDelivery(
                        to = recipientEmailAddr,
                        subject = rendered.subject,
                        body = rendered.body,
                    )
                }
            }
            else
            {
                val body = emailTemplateService.renderExchangeCreatedRecipientEmail(
                    exchangeId = exchangeIdStr,
                    name = exchange.name.orEmpty(),
                    initiatorName = initiatorName,
                    initiatorOrganization = null,
                    sessionMessage = exchange.initialShareMessage,
                    documents = documentTitles,
                    requireSignIn = requireSignInForRecipient || trustedPrimary,
                )
                primaryAudience.forEach { appUser ->
                    emails += ExchangeEmailDelivery(
                        to = appUser.email,
                        subject = "$subjectTitle | Exchange request from $initiatorName",
                        body = body,
                        preferenceAppUserId = appUser.id,
                    )
                }
            }
        }

        if (trustedParticipantAudience.isNotEmpty())
        {
            val body = emailTemplateService.renderExchangeCreatedRecipientEmail(
                exchangeId = exchangeIdStr,
                name = exchange.name.orEmpty(),
                initiatorName = initiatorName,
                initiatorOrganization = null,
                sessionMessage = "You have been invited as a trusted participant.",
                documents = documentTitles,
                requireSignIn = true,
            )
            trustedParticipantAudience.forEach { appUser ->
                emails += ExchangeEmailDelivery(
                    to = appUser.email,
                    subject = "$subjectTitle | Trusted participant invitation from $initiatorName",
                    body = body,
                    preferenceAppUserId = appUser.id,
                )
            }
        }

        emails += ExchangeEmailDelivery(
            to = initiator.email,
            subject = "$subjectTitle | Exchange request sent",
            body = emailTemplateService.renderExchangeCreatedInitiatorEmail(
                exchangeId = exchangeIdStr,
                name = exchange.name.orEmpty(),
                recipientLabel = recipientLabel,
                documents = documentTitles,
            ),
            preferenceAppUserId = initiator.id,
        )

        val exchangeLabel = exchange.name.orEmpty().ifBlank { exchangeIdStr }
        val inAppNotifications = mutableListOf<ExchangeInAppDelivery>()
        primaryAudience.forEach { appUser ->
            inAppNotifications += ExchangeInAppDelivery(
                appUserId = appUser.id,
                type = "exchange.initiated",
                title = "Exchange invitation",
                message = "A new Exchange, $exchangeLabel, is waiting for your decision.",
                data = mapOf("exchangeId" to exchangeIdStr),
            )
        }
        ordinaryParticipantAudience.forEach { appUser ->
            inAppNotifications += ExchangeInAppDelivery(
                appUserId = appUser.id,
                type = "exchange.initiated",
                title = "Exchange initiated",
                message = "A new Exchange, $exchangeLabel, was shared with you.",
                data = mapOf("exchangeId" to exchangeIdStr),
            )
        }
        trustedParticipantAudience.forEach { appUser ->
            inAppNotifications += ExchangeInAppDelivery(
                appUserId = appUser.id,
                type = "exchange.recipient_invitation",
                title = "Trusted participant invitation",
                message = "You were invited to access Exchange $exchangeLabel.",
                data = mapOf("exchangeId" to exchangeIdStr),
            )
        }
        val refreshAppUserIds = buildSet {
            add(initiator.id)
            addAll(primaryAudience.map { it.id })
            addAll(ordinaryParticipantAudience.map { it.id })
            addAll(trustedParticipantAudience.map { it.id })
        }
        exchangeNotificationDeliveryService.scheduleAfterCommit(
            exchangeId = exchange.id,
            exchangeStatus = exchange.status.name,
            emails = emails.distinctBy { it.to.lowercase() to it.subject },
            inAppNotifications = inAppNotifications.distinctBy { it.appUserId to it.type },
            refreshAppUserIds = refreshAppUserIds,
        )
    }

    private fun notificationAudience(
        selectionType: ExchangeRecipientSelectionType,
        principalKind: PrincipalKind,
        principalId: UUID?,
    ): List<AppUser>
    {
        val resolvedPrincipalId = principalId ?: return emptyList()
        val appUserIds = if (principalKind == PrincipalKind.PRINCIPAL_GROUP)
        {
            if (selectionType == ExchangeRecipientSelectionType.TRUSTED_GROUP)
                organizationGroupService.activeOwnerOrManagerUserIds(resolvedPrincipalId)
            else
                organizationGroupService.activeUserIds(resolvedPrincipalId)
        }
        else
        {
            setOf(resolvedPrincipalId)
        }
        return appUserIds.mapNotNull(appUserService::getById)
    }

    private fun recipientPersonLabel(
        recipientAppUser: AppUser?,
        externalEmailSelection: ExternalEmailRecipientSelectionRequest?,
    ): String
    {
        val resolvedUserName = personLabel(
            recipientAppUser?.person?.firstName,
            recipientAppUser?.person?.lastName,
        )
        val requestedExternalName = personLabel(
            externalEmailSelection?.firstName,
            externalEmailSelection?.lastName,
        )
        return resolvedUserName
            ?: requestedExternalName
            ?: recipientAppUser?.email
            ?: externalEmailSelection?.email
            ?: "Recipient"
    }

    private fun personLabel(firstName: String?, lastName: String?): String? =
        listOfNotNull(
            firstName?.trim()?.takeIf { it.isNotBlank() },
            lastName?.trim()?.takeIf { it.isNotBlank() },
        ).joinToString(" ").takeIf { it.isNotBlank() }
}
