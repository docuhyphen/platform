package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.PendingWorkflowStepDtoMapper
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.workflow.PendingWorkflowStepDto
import com.docuhyphen.app.api.model.workflow.WorkflowDecisionRecord
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepDecisionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import com.docuhyphen.app.api.service.exchange.ExchangeLookupService
import com.docuhyphen.app.api.service.organization.PrincipalGroupLookupService
import com.docuhyphen.app.api.service.organization.PrincipalGroupMemberLookupService
import com.docuhyphen.app.api.service.user.AppUserLookupService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class WorkflowStepQueryService @Inject constructor(
    private val stepRepository: WorkflowStepInstanceRepository,
    private val decisionRepository: WorkflowStepDecisionRepository,
    private val instanceRepository: WorkflowInstanceRepository,
    private val principalGroupMemberLookupService: PrincipalGroupMemberLookupService,
    private val principalGroupLookupService: PrincipalGroupLookupService,
    private val exchangeLookupService: ExchangeLookupService,
    private val appUserLookupService: AppUserLookupService,
)
{
    fun decisionsOf(instanceId: UUID): List<WorkflowDecisionRecord> =
        stepRepository.findByInstance(instanceId)
            .flatMap { step -> decisionRepository.findAllByStepInstanceId(step.id) }
            .mapNotNull { recorded ->
                Decision.entries.firstOrNull { it.name == recorded.decision }?.let { decision ->
                    WorkflowDecisionRecord(
                        principal = PrincipalRef(recorded.principalKind, recorded.principalId),
                        decision = decision,
                        decidedAt = recorded.decidedAt.toInstant(),
                    )
                }
            }
            .sortedBy { it.decidedAt }

    fun listPendingForUser(appUserId: UUID): List<PendingWorkflowStepDto>
    {
        val userGroupIds: Set<UUID> = principalGroupMemberLookupService
            .findGroupsForPrincipal(PrincipalKind.USER, appUserId)
            .map { it.principalGroupId }
            .toSet()

        return stepRepository.findPendingForAssignee(appUserId, userGroupIds).mapNotNull { step ->
            val alreadyVoted = decisionRepository
                .findByStepAndPrincipal(step.id, PrincipalKind.USER, appUserId) != null
            if (alreadyVoted) return@mapNotNull null

            val instance = instanceRepository.findById(step.instanceId) ?: return@mapNotNull null
            val subjectData = WorkflowSubjectDataCodec.decodeSubjectData(instance.subjectDataJson)
            val exchangeId =
                if (instance.subjectResourceType == null || instance.subjectResourceType == ResourceType.EXCHANGE.name)
                    instance.subjectResourceId
                else
                    subjectData["exchangeId"]?.let { runCatching { UUID.fromString(it) }.getOrNull() }
            val session = exchangeId?.let { exchangeLookupService.findExchange(it) }
            val initiator = instance.initiatedByAppUserId?.let { appUserLookupService.findById(it) }
            val groupName = subjectData["recipientGroupId"]
                ?.let { runCatching { UUID.fromString(it) }.getOrNull() }
                ?.let { principalGroupLookupService.findById(it)?.name }

            PendingWorkflowStepDtoMapper.toDto(step, instance, exchangeId, session, initiator, groupName)
        }
    }
}
