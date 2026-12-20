package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.workflow.TriggerRequest
import com.docuhyphen.app.api.service.exchange.ExchangeLookupService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class WorkflowSubjectDataEnricher @Inject constructor(
    private val exchangeLookupService: ExchangeLookupService,
)
{
    fun enrichSubjectData(request: TriggerRequest): TriggerRequest
    {
        if (request.subjectResourceType != ResourceType.EXCHANGE.name || request.subjectResourceId == null)
        {
            return request
        }

        val exchange = runCatching { exchangeLookupService.findExchange(request.subjectResourceId) }.getOrNull()
            ?: return request
        val enriched = request.subjectData.toMutableMap()

        fun putIfMissing(key: String, value: String?)
        {
            val normalized = value?.trim()?.takeIf { it.isNotBlank() } ?: return
            if (enriched[key].isNullOrBlank()) enriched[key] = normalized
        }

        putIfMissing("exchangeName", exchange.name)
        putIfMissing("orgId", exchange.ownerOrganizationId?.toString())
        exchange.initiator?.let { initiator ->
            putIfMissing("initiatorId", initiator.id.toString())
            val initiatorName = initiator.person?.let { person ->
                listOfNotNull(person.firstName, person.lastName)
                    .joinToString(" ")
                    .trim()
                    .takeIf { it.isNotBlank() }
            } ?: runCatching { initiator.email }.getOrNull()
            putIfMissing("initiatorName", initiatorName)
        }

        return if (enriched == request.subjectData) request else request.copy(subjectData = enriched)
    }
}
