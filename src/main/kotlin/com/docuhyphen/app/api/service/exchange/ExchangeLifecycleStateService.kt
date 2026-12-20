package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.informationrequest.lifecycle.InformationRequestParentSnapshot
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeLifecycleStateService @Inject constructor(private val repository: ExchangeRepository)
{
    fun snapshot(id: UUID): InformationRequestParentSnapshot? = repository.findById(id)?.let {
        InformationRequestParentSnapshot(it.status, it.isDeleted, requireRecipientSignIn = it.requireRecipientSignIn)
    }

    fun update(exchange: Exchange): Exchange = repository.update(exchange)
}
