package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.exchange.ExchangeInitiationTexts
import com.docuhyphen.app.api.model.variable.VariableResolutionContext
import com.docuhyphen.app.api.resource.model.ExchangeInitiationDto
import com.docuhyphen.app.api.service.organization.OrganizationService
import com.docuhyphen.app.api.service.variable.TemplateVariableInterpolator
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.time.Instant
import java.util.*

@ApplicationScoped
class ExchangeInitiationTextResolver @Inject constructor(
    private val organizationService: OrganizationService,
    private val templateVariableInterpolator: TemplateVariableInterpolator,
)
{
    fun resolve(
        sessionInitiationDto: ExchangeInitiationDto,
        initiator: AppUser,
        organizationId: UUID?,
    ): ExchangeInitiationTexts
    {
        val orgForInterpolation = organizationId?.let { organizationService.getOrganizationById(it) }
        val interpolationContext = VariableResolutionContext(
            user = initiator,
            organization = orgForInterpolation,
            timestamp = Instant.now(),
            overrides = sessionInitiationDto.variableOverrides ?: emptyMap(),
        )
        val resolvedName = sessionInitiationDto.name?.let {
            templateVariableInterpolator.interpolateWithSequences(it, interpolationContext).resolved
        }
        val resolvedDescription = sessionInitiationDto.description?.let {
            templateVariableInterpolator.interpolate(it, interpolationContext).resolved
        }
        val resolvedShareMessage = sessionInitiationDto.initialShareMessage?.let {
            templateVariableInterpolator.interpolate(it, interpolationContext).resolved
        }
        val resolvedDocTitles: Map<Int, String> = sessionInitiationDto.exchangeDocuments
            ?.mapIndexed { i, doc ->
                i to templateVariableInterpolator.interpolate(doc.title, interpolationContext).resolved
            }?.toMap() ?: emptyMap()

        return ExchangeInitiationTexts(resolvedName, resolvedDescription, resolvedShareMessage, resolvedDocTitles)
    }
}
