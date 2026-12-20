package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.InvalidEmailException
import com.docuhyphen.app.api.extension.normalizeEmailOrNull
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.resource.model.*
import com.docuhyphen.app.api.service.auth.AuthenticationService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeInitiationValidator @Inject constructor(
    private val authenticationService: AuthenticationService,
)
{
    fun validateExchangeFields(
        initiator: AppUser,
        sessionInitiationDto: ExchangeInitiationDto,
        documentsOptional: Boolean,
    )
    {
        if (sessionInitiationDto.name.isNullOrBlank())
        {
            throw IllegalArgumentException("Session name is required")
        }

        when (val selection = sessionInitiationDto.primaryRecipient)
        {
            is ExternalEmailRecipientSelectionRequest ->
            {
                if (selection.email.trim().length < 5)
                {
                    throw InvalidEmailException("Recipient email is invalid")
                }

                if (initiator.email.normalizeEmailOrNull() == selection.email.normalizeEmailOrNull())
                {
                    throw IllegalArgumentException("Recipient and Initiator cannot be the same")
                }

                if (authenticationService.isEmailInvalid(selection.email))
                {
                    throw InvalidEmailException("Recipient email is invalid")
                }
                if (selection.firstName.isBlank() || selection.lastName.isBlank())
                {
                    throw IllegalArgumentException("Recipient first and last name are required")
                }
            }

            is RegisteredUserRecipientSelectionRequest ->
            {
                val recipientId = UUID.fromString(selection.appUserId)
                if (recipientId == initiator.id)
                {
                    throw IllegalArgumentException("Recipient and Initiator cannot be the same")
                }
            }

            is InternalGroupRecipientSelectionRequest -> UUID.fromString(selection.groupId)
            is PersonalGroupRecipientSelectionRequest -> UUID.fromString(selection.groupId)
            is TrustedGroupRecipientSelectionRequest ->
            {
                UUID.fromString(selection.organizationId)
                UUID.fromString(selection.groupId)
            }

            is TrustedPersonRecipientSelectionRequest -> UUID.fromString(selection.resolutionId)

            null -> throw IllegalArgumentException("Primary recipient is required")
        }

        if (!documentsOptional && sessionInitiationDto.exchangeDocuments.isNullOrEmpty())
        {
            throw IllegalArgumentException("Add at least one document")
        }

        sessionInitiationDto.participants.forEach {
            val selection = it.selection
            if (selection !is RegisteredUserRecipientSelectionRequest)
            {
                return@forEach
            }

            val participantId = runCatching { UUID.fromString(selection.appUserId) }.getOrNull()
                ?: throw IllegalArgumentException("Participant id is invalid")

            if (participantId == initiator.id)
            {
                throw IllegalArgumentException("Initiator cannot be added as a participant")
            }
        }
    }
}
