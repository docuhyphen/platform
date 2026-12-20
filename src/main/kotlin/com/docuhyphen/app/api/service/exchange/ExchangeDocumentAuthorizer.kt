package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.auth.authz.ShareConstraints
import com.docuhyphen.app.api.model.entity.Document
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class ExchangeDocumentAuthorizer @Inject constructor(
    private val authTokenContext: AuthTokenContext,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val accessAudit: ExchangeDocumentAccessAuditRecorder,
)
{
    enum class DocumentAction
    {
        ADD,
        UPDATE,
        DELETE,
        UPLOAD
    }

    fun validateUserPermissions(exchange: Exchange, action: DocumentAction): PrincipalRef
    {
        val required = when (action)
        {
            DocumentAction.ADD, DocumentAction.UPLOAD -> Action.DOCUMENT_UPLOAD
            DocumentAction.UPDATE -> Action.DOCUMENT_UPDATE
            DocumentAction.DELETE -> Action.DOCUMENT_DELETE
        }

        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw IllegalArgumentException("Permission to perform document action not granted")

        val decision = authorizationService.authorize(
            principal = principal,
            action = required,
            resource = ResourceRef.exchange(exchange.id),
            context = authorizationContextFactory.currentContext(),
        )

        if (decision is Decision.Deny)
        {
            throw IllegalArgumentException("Permission to perform document action not granted")
        }

        return principal
    }

    fun validateDownloadPermission(exchange: Exchange)
    {
        val appUser = authTokenContext.authToken.appUser
            ?: throw IllegalArgumentException("Permission to download document not granted")

        val decision = authorizationService.authorize(
            principal = PrincipalRef.user(appUser.id),
            action = Action.DOCUMENT_DOWNLOAD,
            resource = ResourceRef.exchange(exchange.id),
            context = authorizationContextFactory.currentContext(),
        )

        if (decision is Decision.Deny)
        {
            accessAudit.recordAuthorizationDenied(exchange, appUser.id, Action.DOCUMENT_DOWNLOAD.name)
            throw IllegalArgumentException("Permission to download document not granted")
        }
    }

    fun validateViewPermission(exchange: Exchange)
    {
        val appUser = authTokenContext.authToken.appUser
            ?: throw io.quarkus.security.ForbiddenException("Permission to preview document not granted")
        val decision = authorizationService.authorize(
            principal = PrincipalRef.user(appUser.id),
            action = Action.DOCUMENT_VIEW,
            resource = ResourceRef.exchange(exchange.id),
            context = authorizationContextFactory.currentContext(),
        )
        if (decision is Decision.Deny)
        {
            accessAudit.recordAuthorizationDenied(exchange, appUser.id, Action.DOCUMENT_VIEW.name)
            throw io.quarkus.security.ForbiddenException("Permission to preview document not granted")
        }
    }

    fun validateDownloadFormat(document: Document, constraintsJson: String?)
    {
        val allowed = ShareConstraints.parse(constraintsJson)?.allowedDownloadFormats
            ?: return
        val docType = document.type?.name ?: return
        if (docType !in allowed)
        {
            throw io.quarkus.security.ForbiddenException(
                "Downloading format '$docType' is not permitted. " +
                        "Use the 'Download as PDF' option instead."
            )
        }
    }
}
