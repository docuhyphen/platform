package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.workflow.UpdateWorkflowDefinitionRequest
import com.docuhyphen.app.api.repository.workflow.WorkflowDefinitionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowInstanceRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.exchange.ExchangeLookupService
import com.docuhyphen.app.api.service.organization.PrincipalGroupLookupService
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class WorkflowDefinitionServiceActiveBlockingTest
{
    private val definitionRepository: WorkflowDefinitionRepository = mock()
    private val instanceRepository: WorkflowInstanceRepository = mock()
    private val authorizationContextFactory: AuthorizationContextFactory = mock()
    private val userRoleService: UserRoleService = mock()

    private val principalId = UUID.randomUUID()
    private val orgId = UUID.randomUUID()

    private val service = WorkflowDefinitionService(
        definitionRepository = definitionRepository,
        instanceRepository = instanceRepository,
        stepRepository = mock(),
        transitionRepository = mock(),
        assigneeRepository = mock(),
        decisionRepository = mock(),
        triggerEventRepository = mock(),
        userContactService = mock(),
        principalGroupLookupService = PrincipalGroupLookupService(mock()),
        appUserService = mock(),
        exchangeLookupService = ExchangeLookupService(mock()),
        authorizationService = mock(),
        authorizationContextFactory = authorizationContextFactory,
        userRoleService = userRoleService,
        applicabilityEvaluator = mock(),
        workflowSpecValidator = mock(),
        auditRecorder = mock(),
        subscriptionGuard = mock(),
    )

    @Test
    fun `update is blocked by an escalated instance`()
    {
        val def = existingDefinition()
        whenever(definitionRepository.findById(def.id)).thenReturn(def)
        whenever(instanceRepository.findActiveForDefinition(def.id))
            .thenReturn(listOf(escalatedInstance(def.id)))

        assertThrows(IllegalStateException::class.java) {
            service.updateDefinition(def.id, UpdateWorkflowDefinitionRequest(name = "New name"))
        }
        verify(definitionRepository, never()).update(any())
    }

    @Test
    fun `delete is blocked by an escalated instance`()
    {
        val def = existingDefinition()
        whenever(definitionRepository.findById(def.id)).thenReturn(def)
        whenever(instanceRepository.findActiveForDefinition(def.id))
            .thenReturn(listOf(escalatedInstance(def.id)))

        assertThrows(IllegalStateException::class.java) {
            service.deleteDefinition(def.id, AdminApprovalContext())
        }
        verify(definitionRepository, never()).update(any())
    }

    private fun existingDefinition() = WorkflowDefinition().apply {
        id = UUID.randomUUID()
        name = "Existing"
        triggerEvent = "exchange.blocking_test"
        scope = WorkflowScope.PERSONAL
        createdByAppUserId = principalId
    }.also {
        whenever(authorizationContextFactory.currentPrincipal())
            .thenReturn(PrincipalRef(PrincipalKind.USER, principalId))
        whenever(authorizationContextFactory.currentContext())
            .thenReturn(AuthorizationContext(activeOrgId = orgId))
        whenever(userRoleService.isAppAdmin(principalId)).thenReturn(true)
    }

    private fun escalatedInstance(definitionId: UUID) = WorkflowInstance().apply {
        id = UUID.randomUUID()
        this.definitionId = definitionId
        status = WorkflowInstanceStatus.ESCALATED
    }
}
