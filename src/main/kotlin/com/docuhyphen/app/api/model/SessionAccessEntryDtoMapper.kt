package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.SessionAccessEntryDto
import com.docuhyphen.app.api.model.entity.Share

object SessionAccessEntryDtoMapper
{
    fun toDto(share: Share, displayName: String?, recipientPurpose: String?): SessionAccessEntryDto =
        SessionAccessEntryDto(
            shareId = share.id,
            principalKind = share.principalKind.name,
            principalId = share.principalId,
            displayName = displayName,
            roleName = share.exchangeRoleName(),
            source = share.source.name,
            status = share.status.name,
            recipientPurpose = recipientPurpose,
            grantedByPrincipalKind = share.grantedByPrincipalKind?.name,
            grantedByPrincipalId = share.grantedByPrincipalId,
            grantedAt = share.grantedAt,
            expiresAt = share.expiresAt,
            constraintsJson = share.constraintsJson,
        )
}
