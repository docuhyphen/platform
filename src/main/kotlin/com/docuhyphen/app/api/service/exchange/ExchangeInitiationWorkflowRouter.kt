package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.entity.ExchangeRecipientType.GROUP
import com.docuhyphen.app.api.model.exchange.ExchangeInitiationApproval
import com.docuhyphen.app.api.model.exchange.ResolvedExchangeRecipientSelection
import com.docuhyphen.app.api.model.workflow.TriggerRequest
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.organization.OrganizationService
import com.docuhyphen.app.api.service.workflow.WorkflowEngineService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class ExchangeInitiationWorkflowRouter @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val authTokenContext: AuthTokenContext,
    private val organizationService: OrganizationService,
    private val workflowEngineService: WorkflowEngineService,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeInitiationWorkflowRouter::class.java)
    }

    fun route(
        savedExchange: Exchange,
        initiator: AppUser,
        resolvedPrimary: ResolvedExchangeRecipientSelection,
        recipientGroupId: UUID?,
        appUserRecipient: AppUser?,
    ): ExchangeInitiationApproval
    {
        val orgId = authTokenContext.activeOrganizationId
        val orgSettings = orgId?.let { organizationService.getOrganizationById(it) }?.settings

        val draftResult = workflowEngineService.trigger(
            TriggerRequest(
                triggerEvent = "exchange.draft_submitted",
                subjectResourceType = ResourceType.EXCHANGE.name,
                subjectResourceId = savedExchange.id,
                organizationId = orgId,
                subjectData = buildMap {
                    put("initiatorId", initiator.id.toString())
                    orgId?.let { put("orgId", it.toString()) }
                },
                initiatedByAppUserId = initiator.id,
            )
        )
        val draftApprovalPending = draftResult != null

        val trustedRecipient = resolvedPrimary.selectionType == ExchangeRecipientSelectionType.TRUSTED_GROUP ||
                resolvedPrimary.selectionType == ExchangeRecipientSelectionType.TRUSTED_PERSON
        val requireAcceptance = trustedRecipient || (orgSettings?.requireRecipientAcceptance ?: true)
        val recipientNeedsApproval: Boolean

        if (draftApprovalPending)
        {
            recipientNeedsApproval = true
            logger.info(
                "Exchange {} has draft approval pending (workflow instance {}); share held PENDING_APPROVAL",
                savedExchange.id, draftResult.instanceId,
            )
        }
        else if (requireAcceptance)
        {
            val subjectData = buildMap<String, String> {
                put("initiatorId", initiator.id.toString())
                put("recipientType", resolvedPrimary.selectionType.name)
                put("exchangeName", savedExchange.name ?: "")
                initiator.person?.let { p ->
                    listOfNotNull(p.firstName, p.lastName)
                        .joinToString(" ")
                        .takeIf { it.isNotBlank() }
                        ?.let { put("initiatorName", it) }
                }
                orgId?.let { put("orgId", it.toString()) }
                when (resolvedPrimary.recipientType)
                {
                    GROUP -> recipientGroupId?.let { put("recipientGroupId", it.toString()) }
                    else -> appUserRecipient?.let { put("recipientId", it.id.toString()) }
                }
            }

            val acceptanceResult = workflowEngineService.trigger(
                TriggerRequest(
                    triggerEvent = "exchange.acceptance_pending",
                    subjectResourceType = ResourceType.EXCHANGE.name,
                    subjectResourceId = savedExchange.id,
                    organizationId = orgId,
                    subjectData = subjectData,
                    initiatedByAppUserId = initiator.id,
                )
            )

            recipientNeedsApproval = trustedRecipient || acceptanceResult != null
            if (acceptanceResult != null)
            {
                logger.info(
                    "Exchange {} requires recipient acceptance (workflow instance {}); share held PENDING_APPROVAL",
                    savedExchange.id, acceptanceResult.instanceId,
                )
            }
        }
        else
        {
            savedExchange.status = ExchangeStatus.ACCEPTED_STARTED
            exchangeRepository.update(savedExchange)
            workflowEngineService.trigger(
                TriggerRequest(
                    triggerEvent = "exchange.activated",
                    subjectResourceType = ResourceType.EXCHANGE.name,
                    subjectResourceId = savedExchange.id,
                    organizationId = orgId,
                    subjectData = buildMap {
                        put("initiatorId", initiator.id.toString())
                        orgId.let { put("orgId", it.toString()) }
                    },
                    initiatedByAppUserId = initiator.id,
                )
            )
            recipientNeedsApproval = false
            logger.info("Exchange {} created with auto-accept (requireRecipientAcceptance=false)", savedExchange.id)
        }

        return ExchangeInitiationApproval(draftApprovalPending, requireAcceptance, recipientNeedsApproval)
    }
}
