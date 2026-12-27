package com.docuhyphen.app.api.service.communication

import com.docuhyphen.app.api.model.communication.CommunicationSource
import com.docuhyphen.app.api.model.communication.RenderedCommunication
import com.docuhyphen.app.api.repository.communication.CommunicationRepository
import com.docuhyphen.app.api.service.variable.TemplateVariableInterpolator
import com.docuhyphen.app.api.model.variable.VariableResolutionContext
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class CommunicationResolver @Inject constructor(
    private val repository: CommunicationRepository,
    private val interpolator: TemplateVariableInterpolator,
)
{
    private val logger = LoggerFactory.getLogger(CommunicationResolver::class.java)

    fun resolve(
        communicationId: String?,
        subjectData: Map<String, String>,
        context: VariableResolutionContext,
    ): RenderedCommunication?
    {
        if (communicationId == null) return null

        val id = runCatching { UUID.fromString(communicationId) }.getOrElse {
            logger.warn("Invalid communication ID in workflow spec: '{}'", communicationId)
            return null
        }

        val communication = repository.findById(id) ?: run {
            logger.warn("Communication {} not found; falling back to default notification", id)
            return null
        }

        if (!communication.isActive || communication.isDeleted)
        {
            logger.warn("Communication {} is inactive or deleted; falling back", id)
            return null
        }

        val enrichedContext = context.copy(overrides = context.overrides + subjectData)
        return render(communication.subject, communication.body, enrichedContext)
    }

    fun render(subject: String, body: String, context: VariableResolutionContext): RenderedCommunication
    {
        val hasSeqTokens = subject.contains("{{SEQ:") || body.contains("{{SEQ:")

        return if (hasSeqTokens)
        {
            val resolvedSubject = interpolator.interpolateWithSequences(subject, context).resolved
            val resolvedBody = interpolator.interpolateWithSequences(body, context).resolved
            RenderedCommunication(subject = resolvedSubject, body = resolvedBody)
        }
        else
        {
            val resolvedSubject = interpolator.interpolate(subject, context).resolved
            val resolvedBody = interpolator.interpolate(body, context).resolved
            RenderedCommunication(subject = resolvedSubject, body = resolvedBody)
        }
    }

    fun sourceOf(communicationId: UUID): CommunicationSource?
    {
        val communication = repository.findById(communicationId) ?: return null
        if (!communication.isActive || communication.isDeleted) return null
        return CommunicationSource(
            id = communication.id,
            scope = communication.scope,
            organizationId = communication.organizationId,
            createdByAppUserId = communication.createdByAppUserId,
            subject = communication.subject,
            body = communication.body,
        )
    }
}
