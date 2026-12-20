package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeDocumentNotFoundException
import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.model.entity.Document
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeDocumentLocator @Inject constructor(
    private val sessionRepo: ExchangeRepository,
)
{
    fun getExchange(exchangeId: String): Exchange
    {
        return sessionRepo.findById(UUID.fromString(exchangeId))
            ?: throw ExchangeNotFoundException("Exchange not found")
    }

    fun getDocument(exchange: Exchange, documentId: String): Document
    {
        val parsedDocumentId = UUID.fromString(documentId)
        return sessionRepo.findDocumentBySessionIdAndDocumentId(exchange.id, parsedDocumentId)
            ?: throw ExchangeDocumentNotFoundException("Document not found")
    }
}
