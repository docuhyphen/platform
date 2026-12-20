package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.MfaSessionDto
import com.docuhyphen.app.api.model.entity.MfaRecord
import com.docuhyphen.app.api.model.entity.MultifactorAuthenticationType
import java.util.*

object MfaSessionDtoMapper
{
    fun toIssuedDto(
        sessionId: String,
        otp: String?,
        hashedOtp: String?,
        mfaType: MultifactorAuthenticationType,
        emailFallbackEnabled: Boolean,
    ): MfaSessionDto =
        MfaSessionDto().apply {
            this.id = UUID.fromString(sessionId)
            this.mfaToken = otp
            this.mfaTokenHashed = hashedOtp
            this.mfaType = mfaType.name
            this.emailFallbackEnabled = emailFallbackEnabled
        }

    fun toPendingDto(mfaRecord: MfaRecord): MfaSessionDto =
        MfaSessionDto().apply {
            this.id = UUID.fromString(mfaRecord.sessionId)
            this.mfaTokenHashed = mfaRecord.mfaToken
            this.mfaType = mfaRecord.mfaType?.name
        }

    fun toEmailFallbackDto(mfaRecord: MfaRecord): MfaSessionDto =
        MfaSessionDto().apply {
            this.id = UUID.fromString(mfaRecord.sessionId)
            this.mfaType = MultifactorAuthenticationType.EMAIL.name
            this.emailFallbackEnabled = true
        }
}
