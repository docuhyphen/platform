package com.docuhyphen.app.api.service.variable

import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.UpdateVariableRequest
import com.docuhyphen.app.api.model.entity.VariableDefinition
import com.docuhyphen.app.api.model.entity.VariableScope
import com.docuhyphen.app.api.repository.variable.VariableDefinitionRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import io.quarkus.security.ForbiddenException
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.any
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class VariableAuthorizationTest
{
    private val userId: UUID = UUID.randomUUID()
    private val otherUserId: UUID = UUID.randomUUID()
    private val principal = PrincipalRef.user(userId)

    private fun makeFactory(context: AuthorizationContext = AuthorizationContext.ANONYMOUS): AuthorizationContextFactory
    {
        val f = mock<AuthorizationContextFactory>()
        whenever(f.currentPrincipal()).thenReturn(principal)
        whenever(f.currentContext()).thenReturn(context)
        return f
    }

    private fun makeAuthService(vararg allowed: Action): AuthorizationService
    {
        val svc = mock<AuthorizationService>()
        whenever(svc.authorize(any(), any(), any(), any())).thenAnswer { inv ->
            val action = inv.getArgument<Action>(1)
            if (action in allowed) Decision.Allow() else Decision.Deny("test-deny", "denied in test")
        }
        return svc
    }

    private fun makeRoleService(
        appAdmin: Boolean = false,
        orgAdmin: Boolean = false,
    ): UserRoleService
    {
        val svc = mock<UserRoleService>()
        whenever(svc.isAppAdmin(any())).thenReturn(appAdmin)
        whenever(svc.isOrgAdminIn(any(), any())).thenReturn(orgAdmin)
        return svc
    }

    private fun makeVariable(
        scope: VariableScope,
        createdBy: UUID = userId,
    ): VariableDefinition = VariableDefinition().apply {
        this.scope = scope
        this.createdByAppUserId = createdBy
        this.key = "TEST_VAR"
    }

    private fun makeVariableService(
        authSvc: AuthorizationService = makeAuthService(),
        factory: AuthorizationContextFactory = makeFactory(),
        roleService: UserRoleService = makeRoleService(),
        repo: VariableDefinitionRepository = mock(),
    ): VariableDefinitionService = VariableDefinitionService(
        repository = repo,
        adminActionGuardService = mock(),
        authorizationService = authSvc,
        authorizationContextFactory = factory,
        userRoleService = roleService,
        variableSubscriptionGuard = mock<VariableSubscriptionGuard>(),
    )

    @Test
    fun `VariableDefinitionService updateVariable - PERSONAL non-owner denied`()
    {
        val variable = makeVariable(VariableScope.PERSONAL, createdBy = otherUserId)
        val repo = mock<VariableDefinitionRepository>()
        whenever(repo.findById(variable.id)).thenReturn(variable)

        val svc = makeVariableService(repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateVariable(variable.id, UpdateVariableRequest(), AdminApprovalContext())
        }
    }

    @Test
    fun `VariableDefinitionService updateVariable - PERSONAL owner passes auth gate`()
    {
        val variable = makeVariable(VariableScope.PERSONAL, createdBy = userId)
        val repo = mock<VariableDefinitionRepository>()
        whenever(repo.findById(variable.id)).thenReturn(variable)
        whenever(repo.update(any())).thenReturn(variable)

        val svc = makeVariableService(repo = repo)
        try
        {
            svc.updateVariable(variable.id, UpdateVariableRequest(), AdminApprovalContext())
        }
        catch (e: Exception)
        {
            assert(e !is ForbiddenException) { "Should not throw ForbiddenException; got $e" }
        }
    }

    @Test
    fun `VariableDefinitionService updateVariable - ORG VARIABLE_EDIT denied`()
    {
        val variable = makeVariable(VariableScope.ORG)
        val repo = mock<VariableDefinitionRepository>()
        whenever(repo.findById(variable.id)).thenReturn(variable)

        val svc = makeVariableService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateVariable(variable.id, UpdateVariableRequest(), AdminApprovalContext())
        }
    }

    @Test
    fun `VariableDefinitionService updateVariable - ORG APP_ADMIN does not bypass check`()
    {
        val variable = makeVariable(VariableScope.ORG)
        val repo = mock<VariableDefinitionRepository>()
        whenever(repo.findById(variable.id)).thenReturn(variable)

        val svc = makeVariableService(roleService = makeRoleService(appAdmin = true), repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateVariable(variable.id, UpdateVariableRequest(), AdminApprovalContext())
        }
    }
}
