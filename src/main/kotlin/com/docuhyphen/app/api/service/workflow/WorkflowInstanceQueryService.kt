package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.WorkflowDefinitionDtoMapper
import com.docuhyphen.app.api.model.dto.ExchangeClearanceStatusDto
import com.docuhyphen.app.api.model.dto.WorkflowInstanceDetailResponseDto
import com.docuhyphen.app.api.model.dto.WorkflowInstanceListItemDto
import com.docuhyphen.app.api.model.entity.WorkflowInstanceStatus
import com.docuhyphen.app.api.repository.workflow.WorkflowDefinitionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepAssigneeRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepDecisionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepTransitionRepository
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class WorkflowInstanceQueryService @Inject constructor(
    private val definitionRepository: WorkflowDefinitionRepository,
    private val instanceRepository: WorkflowInstanceRepository,
    private val stepRepository: WorkflowStepInstanceRepository,
    private val transitionRepository: WorkflowStepTransitionRepository,
    private val assigneeRepository: WorkflowStepAssigneeRepository,
    private val decisionRepository: WorkflowStepDecisionRepository,
    private val appUserService: AppUserService,
    private val authorizationContextFactory: AuthorizationContextFactory,
)
{
    fun listInstances(
        status: String?,
        subjectResourceType: String?,
        page: Int,
        pageSize: Int,
    ): List<WorkflowInstanceListItemDto>
    {
        val activeOrgId = authorizationContextFactory.currentContext().activeOrgId
            ?: throw ForbiddenException("Organization membership required to view workflow instances")

        val statusEnum = status?.let {
            runCatching { WorkflowInstanceStatus.valueOf(it.uppercase()) }.getOrElse {
                throw IllegalArgumentException("Invalid status filter: $it")
            }
        }
        return instanceRepository.findForOrg(activeOrgId, statusEnum, subjectResourceType, page, pageSize)
            .map { instance ->
                val defName = runCatching { definitionRepository.findById(instance.definitionId)?.name }.getOrNull()
                WorkflowDefinitionDtoMapper.toInstanceListItemDto(instance, defName)
            }
    }

    fun listInstancesForSubject(resourceType: String, resourceId: UUID): List<WorkflowInstanceListItemDto> =
        instanceRepository.findForSubject(resourceType, resourceId)
            .map { instance ->
                val defName = runCatching { definitionRepository.findById(instance.definitionId)?.name }.getOrNull()
                WorkflowDefinitionDtoMapper.toInstanceListItemDto(instance, defName)
            }

    fun listInstancesForSubject(
        resourceType: String,
        resourceId: UUID,
        organizationId: UUID
    ): List<WorkflowInstanceListItemDto> =
        instanceRepository.findForSubject(resourceType, resourceId, organizationId)
            .map { instance ->
                val defName = runCatching { definitionRepository.findById(instance.definitionId)?.name }.getOrNull()
                WorkflowDefinitionDtoMapper.toInstanceListItemDto(instance, defName)
            }

    fun listInstancesForSubject(
        resourceType: String,
        resourceId: UUID,
        organizationId: UUID,
        callerId: UUID,
    ): List<WorkflowInstanceListItemDto> =
        instanceRepository.findForSubjectIncludingCrossOrgPendingAssignee(
            resourceType,
            resourceId,
            organizationId,
            callerId
        )
            .map { instance ->
                val defName = runCatching { definitionRepository.findById(instance.definitionId)?.name }.getOrNull()
                WorkflowDefinitionDtoMapper.toInstanceListItemDto(instance, defName)
            }

    fun getExchangeClearanceStatus(exchangeId: UUID, callerOrgId: UUID): ExchangeClearanceStatusDto
    {
        val myInstances = instanceRepository.findForSubject("EXCHANGE", exchangeId, callerOrgId)
        val counterpartyInstances = instanceRepository.findForSubjectExcludingOrg("EXCHANGE", exchangeId, callerOrgId)

        return WorkflowDefinitionDtoMapper.toClearanceStatusDto(myInstances, counterpartyInstances)
    }

    fun getInstanceDetail(id: UUID): WorkflowInstanceDetailResponseDto
    {
        val activeOrgId = authorizationContextFactory.currentContext().activeOrgId

        val instance = instanceRepository.findById(id)
            ?: throw IllegalArgumentException("Workflow instance not found: $id")

        if (activeOrgId == null || instance.organizationId != activeOrgId)
        {
            throw ForbiddenException("Access denied to workflow instance $id")
        }

        val steps = stepRepository.findByInstance(instance.id)
        val transitions = transitionRepository.findByInstanceId(instance.id)
        val defName = runCatching { definitionRepository.findById(instance.definitionId)?.name }.getOrNull()
        val stepDtos = steps.map { step ->
            WorkflowDefinitionDtoMapper.toStepDto(
                step,
                assigneeRepository.findAllByStepInstanceId(step.id),
                decisionRepository.findAllByStepInstanceId(step.id),
                ::resolveDisplayInfo,
            )
        }
        return WorkflowDefinitionDtoMapper.toInstanceDetailDto(instance, defName, stepDtos, transitions)
    }

    private fun resolveDisplayInfo(kind: String, id: String): Pair<String?, String?>
    {
        if (kind != "USER" && kind != "APP_USER" && kind != "PRINCIPAL") return Pair(null, null)
        return runCatching {
            val uuid = UUID.fromString(id)
            val user = appUserService.getById(uuid) ?: return Pair(null, null)
            val name = listOfNotNull(user.person?.firstName, user.person?.lastName)
                .joinToString(" ").ifBlank { null }
            Pair(name, user.email)
        }.getOrDefault(Pair(null, null))
    }
}
