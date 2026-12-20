package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.ExchangeRecipientSelectionType
import com.docuhyphen.app.api.model.entity.ExchangeShareRoleName
import com.docuhyphen.app.api.model.exchange.ExchangeInitiationRecipients
import com.docuhyphen.app.api.model.exchange.ExchangeResolvedParticipant
import com.docuhyphen.app.api.resource.model.ExchangeInitiationDto
import com.docuhyphen.app.api.resource.model.ExchangeRecipientSelectionRequest
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeInitiationRecipientResolver @Inject constructor(
    private val exchangeRecipientSelectionResolver: ExchangeRecipientSelectionResolver,
)
{
    internal fun resolve(
        sessionInitiationDto: ExchangeInitiationDto,
        primarySelectionRequest: ExchangeRecipientSelectionRequest,
        initiator: AppUser,
        activeOrganizationId: UUID?,
    ): ExchangeInitiationRecipients
    {
        val resolvedPrimary = exchangeRecipientSelectionResolver.resolve(
            primarySelectionRequest,
            initiator,
            activeOrganizationId,
        )
        val resolvedParticipants = sessionInitiationDto.participants.map { participant ->
            require(participant.role != ExchangeShareRoleName.OWNER) {
                "Exchange owner cannot be added as a participant"
            }
            val resolved = exchangeRecipientSelectionResolver.resolve(
                participant.selection,
                initiator,
                activeOrganizationId,
            )
            require(resolved.selectionType != ExchangeRecipientSelectionType.EXTERNAL_EMAIL) {
                "External email participants are not supported"
            }
            ExchangeResolvedParticipant(resolved, participant.role)
        }
        val primaryPrincipal = resolvedPrimary.principalKind to resolvedPrimary.principalId
        val participantPrincipals = resolvedParticipants.map {
            it.selection.principalKind to it.selection.principalId
        }
        require(primaryPrincipal !in participantPrincipals) {
            "The primary recipient cannot also be an additional participant"
        }
        require(participantPrincipals.distinct().size == participantPrincipals.size) {
            "An additional participant cannot be selected more than once"
        }

        return ExchangeInitiationRecipients(resolvedPrimary, resolvedParticipants)
    }
}
