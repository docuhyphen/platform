package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.ExchangeRecipientSelectionType
import com.docuhyphen.app.api.model.exchange.ResolvedExchangeRecipientSelection
import com.docuhyphen.app.api.resource.model.ExchangeRecipientSelectionRequest
import com.docuhyphen.app.api.resource.model.TrustedGroupRecipientSelectionRequest
import com.docuhyphen.app.api.resource.model.TrustedPersonRecipientSelectionRequest
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeTrustedSelectionResolver @Inject constructor(
    private val exchangeRecipientSelectionResolver: ExchangeRecipientSelectionResolver,
)
{
    fun resolveTrustedSelection(
        selection: ExchangeRecipientSelectionRequest,
        caller: com.docuhyphen.app.api.model.entity.AppUser,
        senderOrganizationId: UUID,
    ): ResolvedExchangeRecipientSelection
    {
        if (selection !is TrustedPersonRecipientSelectionRequest &&
            selection !is TrustedGroupRecipientSelectionRequest
        )
        {
            throw IllegalArgumentException(
                "A trusted participant must be a verified member or published group from a Trusted Organization",
            )
        }
        val resolved = exchangeRecipientSelectionResolver.resolve(selection, caller, senderOrganizationId)
        when (selection)
        {
            is TrustedPersonRecipientSelectionRequest ->
            {
                require(resolved.selectionType == ExchangeRecipientSelectionType.TRUSTED_PERSON) {
                    "The resolved selection does not match the requested trusted person"
                }
                requireNotNull(resolved.preparedPersonResolution) {
                    "The trusted person selection has no verification evidence"
                }
            }

            is TrustedGroupRecipientSelectionRequest ->
            {
                require(resolved.selectionType == ExchangeRecipientSelectionType.TRUSTED_GROUP) {
                    "The resolved selection does not match the requested trusted group"
                }
                requireNotNull(resolved.trustedGroupValidation) {
                    "The trusted group selection has no verification evidence"
                }
            }

            else -> error("Unsupported trusted participant selection")
        }
        return resolved
    }
}
