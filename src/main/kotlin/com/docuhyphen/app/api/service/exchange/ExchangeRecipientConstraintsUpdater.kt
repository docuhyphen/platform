package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.auth.authz.ShareConstraints
import com.docuhyphen.app.api.resource.model.UpdateExchangeRequest
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeRecipientConstraintsUpdater @Inject constructor(
    private val shareService: ShareService,
)
{
    fun applyRequestedConstraints(sessionUUID: UUID, request: UpdateExchangeRequest?)
    {
        if (request?.allowDocumentAddition != null ||
            request?.allowDocumentDeletion != null ||
            request?.allowDocumentDownload != null ||
            request?.allowDocumentUpdate != null ||
            request?.allowDocumentUpload != null ||
            request?.allowedDownloadFormats != null
        )
        {
            val currentJson = shareService.recipientConstraintsJson(sessionUUID) ?: "{}"
            val currentConstraints = ShareConstraints.parse(currentJson)
                ?: ShareConstraints.PERMISSIVE
            val addition = request.allowDocumentAddition
                ?: currentJson.contains("\"allow_document_addition\":true")
            val deletion = request.allowDocumentDeletion
                ?: currentJson.contains("\"allow_document_deletion\":true")
            val download = request.allowDocumentDownload
                ?: currentJson.contains("\"can_download\":true")
            val update = request.allowDocumentUpdate
                ?: currentJson.contains("\"allow_document_update\":true")
            val upload = request.allowDocumentUpload
                ?: currentJson.contains("\"allow_document_upload\":true")
            val requireSignIn = request.requireRecipientSignIn
                ?: currentJson.contains("\"require_recipient_sign_in\":true")

            val parts = mutableListOf(
                """"can_download":$download""",
                """"allow_document_addition":$addition""",
                """"allow_document_deletion":$deletion""",
                """"allow_document_update":$update""",
                """"allow_document_upload":$upload""",
                """"require_recipient_sign_in":$requireSignIn""",
            )

            val formats =
                if (request.allowedDownloadFormats != null) request.allowedDownloadFormats else currentConstraints.allowedDownloadFormats
            if (formats != null && formats.isNotEmpty())
            {
                val formatsArray = formats.joinToString(",") { "\"$it\"" }
                parts.add(""""allowed_download_formats":[$formatsArray]""")
            }

            val constraintsJson = parts.joinToString(prefix = "{", postfix = "}", separator = ",")

            shareService.updateRecipientConstraints(sessionUUID, constraintsJson)
        }
    }
}
