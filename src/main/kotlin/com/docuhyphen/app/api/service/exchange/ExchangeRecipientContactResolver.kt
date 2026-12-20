package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.ExchangeShareRoleName
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.entity.ShareSource
import com.docuhyphen.app.api.repository.exchange.ExternalParticipantRepository
import com.docuhyphen.app.api.repository.exchange.ShareRepository
import com.docuhyphen.app.api.service.organization.PrincipalGroupLookupService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeRecipientContactResolver @Inject constructor(
    private val shareService: ShareService,
    private val shareRepository: ShareRepository,
    private val externalParticipantRepository: ExternalParticipantRepository,
    private val principalGroupLookupService: PrincipalGroupLookupService,
    private val appUserService: AppUserService,
)
{
    fun resolveRecipientEmail(exchangeId: UUID, includeInactive: Boolean = false): String? =
        resolvePrimaryRecipientUser(exchangeId, includeInactive)?.email
            ?: resolvePrimaryRecipientParticipantEmail(exchangeId, includeInactive)

    private fun resolvePrimaryRecipientUser(exchangeId: UUID, includeInactive: Boolean = false) =
        (if (includeInactive) shareService.primaryRecipientUserIdForDisplay(exchangeId)
        else shareService.primaryRecipientUserId(
            exchangeId
        ))
            ?.let { appUserService.getById(it) }

    private fun resolvePrimaryRecipientGroupLabel(exchangeId: UUID, includeInactive: Boolean = false): String? =
        (if (includeInactive) shareService.primaryRecipientGroupIdForDisplay(exchangeId)
        else shareService.primaryRecipientGroupId(
            exchangeId
        ))
            ?.let { groupId -> principalGroupLookupService.findById(groupId)?.name }
            ?.takeIf { it.isNotBlank() }
            ?.let { "Group: $it" }

    private fun resolvePrimaryRecipientParticipantLabel(exchangeId: UUID, includeInactive: Boolean = false): String? =
        resolvePrimaryRecipientParticipant(exchangeId, includeInactive)
            ?.let { participant ->
                participant.displayName?.trim()?.takeIf { it.isNotBlank() } ?: participant.email
            }

    private fun resolvePrimaryRecipientParticipantEmail(exchangeId: UUID, includeInactive: Boolean = false): String? =
        resolvePrimaryRecipientParticipant(exchangeId, includeInactive)?.email

    private fun resolvePrimaryRecipientParticipant(exchangeId: UUID, includeInactive: Boolean = false) =
        (if (includeInactive) shareRepository.findAllByResource(ResourceType.EXCHANGE, exchangeId)
        else shareRepository.findActiveByResource(ResourceType.EXCHANGE, exchangeId))
            .firstOrNull {
                it.principalKind == PrincipalKind.PARTICIPANT &&
                        it.roleName != ExchangeShareRoleName.OWNER.name &&
                        it.source == ShareSource.DIRECT
            }
            ?.principalId
            ?.let { externalParticipantRepository.findById(it) }

    fun resolveUserLabel(appUserId: UUID?): String? =
        appUserId
            ?.let { appUserService.getById(it) }
            ?.let { appUser ->
                listOfNotNull(
                    appUser.person?.firstName?.trim()?.takeIf { it.isNotBlank() },
                    appUser.person?.lastName?.trim()?.takeIf { it.isNotBlank() },
                ).joinToString(" ").ifBlank { appUser.email }
            }

    fun resolveRecipientLabel(exchangeId: UUID, includeInactive: Boolean = false): String =
        resolvePrimaryRecipientUser(exchangeId, includeInactive)
            ?.let { appUser ->
                listOfNotNull(
                    appUser.person?.firstName?.trim()?.takeIf { it.isNotBlank() },
                    appUser.person?.lastName?.trim()?.takeIf { it.isNotBlank() },
                ).joinToString(" ").ifBlank { appUser.email }
            }
            ?: resolvePrimaryRecipientParticipantLabel(exchangeId, includeInactive)
            ?: resolvePrimaryRecipientGroupLabel(exchangeId, includeInactive)
            ?: resolveRecipientEmail(exchangeId, includeInactive)
            ?: "Recipient"
}
