package com.docuhyphen.app.api.model.exchange

internal data class ExchangeInitiationRecipients(
    val primary: ResolvedExchangeRecipientSelection,
    val participants: List<ExchangeResolvedParticipant>,
)

data class ExchangeInitiationTexts(
    val name: String?,
    val description: String?,
    val shareMessage: String?,
    val documentTitles: Map<Int, String>,
)

data class ExchangeInitiationApproval(
    val draftApprovalPending: Boolean,
    val requireAcceptance: Boolean,
    val recipientNeedsApproval: Boolean,
)
