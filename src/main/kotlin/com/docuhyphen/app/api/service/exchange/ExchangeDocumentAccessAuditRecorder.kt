package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.audit.AuditEventDraft
import com.docuhyphen.app.api.model.entity.Document
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.service.audit.AuditCaptureFailedException
import com.docuhyphen.app.api.service.audit.AuditDraftInvalidException
import com.docuhyphen.app.api.service.audit.AuditOwnerScopeResolver
import com.docuhyphen.app.api.service.audit.AuditRecorder
import com.docuhyphen.app.api.service.audit.catalog.AuditActorKind
import com.docuhyphen.app.api.service.audit.catalog.AuditEventType
import com.docuhyphen.app.api.service.audit.catalog.AuditOutcome
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class ExchangeDocumentAccessAuditRecorder @Inject constructor(
    private val authTokenContext: AuthTokenContext,
    private val auditRecorder: AuditRecorder,
    private val auditOwnerScopeResolver: AuditOwnerScopeResolver,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeDocumentAccessAuditRecorder::class.java)
    }

    fun recordDocumentAccessEvent(
        eventType: AuditEventType,
        document: Document,
        exchange: Exchange,
        actorKind: AuditActorKind,
        actorId: UUID?,
        extraPayload: Map<String, String> = emptyMap(),
    )
    {
        try
        {
            auditRecorder.record(
                AuditEventDraft(
                    eventTypeKey = eventType.key,
                    outcome = AuditOutcome.SUCCESS,
                    actorId = actorId,
                    actorKind = actorKind,
                    actorRole = if (actorId != null) "APP_USER" else "PUBLIC_LINK_OR_EMAIL_ACTOR",
                    targetType = ResourceType.DOCUMENT.name,
                    targetId = document.id.toString(),
                    targetLabel = document.title,
                    owner = auditOwnerScopeResolver.resolve(ResourceType.EXCHANGE, exchange.id),
                    payload = buildMap {
                        put("document_title", document.title ?: "")
                        put("exchange_id", exchange.id.toString())
                        put("exchange_name", exchange.name ?: "Exchange")
                        putAll(extraPayload)
                    },
                )
            )
        }
        catch (e: AuditDraftInvalidException)
        {
            logger.warn(
                "ExchangeDocumentService: AuditRecorder rejected draft for eventType={}: {}",
                eventType.key,
                e.message
            )
        }
        catch (e: AuditCaptureFailedException)
        {
            logger.error(
                "ExchangeDocumentService: AuditRecorder capture failed (fail-closed) for eventType={}: {}",
                eventType.key, e.message, e,
            )
        }
    }

    fun recordZipExportEvent(exchange: Exchange, documents: List<Document>)
    {
        val actorId = authTokenContext.authToken.appUser?.id
        try
        {
            auditRecorder.record(
                AuditEventDraft(
                    eventTypeKey = AuditEventType.DOCUMENT_ZIP_EXPORT.key,
                    outcome = AuditOutcome.SUCCESS,
                    actorId = actorId,
                    actorKind = AuditActorKind.HUMAN,
                    actorRole = "APP_USER",
                    targetType = ResourceType.EXCHANGE.name,
                    targetId = exchange.id.toString(),
                    targetLabel = exchange.name,
                    owner = auditOwnerScopeResolver.resolve(ResourceType.EXCHANGE, exchange.id),
                    payload = mapOf(
                        "document_count" to documents.size.toString(),
                        "document_ids" to documents.joinToString(",") { it.id.toString() },
                    ),
                )
            )
        }
        catch (e: AuditDraftInvalidException)
        {
            logger.warn(
                "ExchangeDocumentService: AuditRecorder rejected draft for eventType={}: {}",
                AuditEventType.DOCUMENT_ZIP_EXPORT.key,
                e.message
            )
        }
        catch (e: AuditCaptureFailedException)
        {
            logger.error(
                "ExchangeDocumentService: AuditRecorder capture failed (fail-closed) for eventType={}: {}",
                AuditEventType.DOCUMENT_ZIP_EXPORT.key, e.message, e,
            )
        }
    }

    fun recordAuthorizationDenied(exchange: Exchange, actorId: UUID?, action: String)
    {
        try
        {
            auditRecorder.record(
                AuditEventDraft(
                    eventTypeKey = AuditEventType.AUTHORIZATION_DENIED.key,
                    outcome = AuditOutcome.DENIED,
                    actorId = actorId,
                    actorKind = AuditActorKind.HUMAN,
                    targetType = ResourceType.EXCHANGE.name,
                    targetId = exchange.id.toString(),
                    targetLabel = exchange.name,
                    owner = auditOwnerScopeResolver.resolve(ResourceType.EXCHANGE, exchange.id),
                    payload = mapOf("action" to action),
                )
            )
        }
        catch (e: AuditDraftInvalidException)
        {
            logger.warn("ExchangeDocumentService: AuditRecorder rejected AUTHORIZATION_DENIED draft: {}", e.message)
        }
        catch (e: AuditCaptureFailedException)
        {
            logger.error(
                "ExchangeDocumentService: AuditRecorder capture failed (fail-closed) for AUTHORIZATION_DENIED: {}",
                e.message,
                e
            )
        }
    }
}
