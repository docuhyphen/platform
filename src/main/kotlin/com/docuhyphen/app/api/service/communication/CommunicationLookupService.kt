package com.docuhyphen.app.api.service.communication

import com.docuhyphen.app.api.model.entity.Communication
import com.docuhyphen.app.api.repository.communication.CommunicationRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class CommunicationLookupService @Inject constructor(
    private val communicationRepository: CommunicationRepository,
) {
    fun findById(communicationId: UUID): Communication? = communicationRepository.findById(communicationId)
}
