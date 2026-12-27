package com.docuhyphen.app.api.service.variable

import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.UpdateSequenceRequest
import com.docuhyphen.app.api.model.entity.SequenceDefinition
import com.docuhyphen.app.api.repository.variable.SequenceDefinitionRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import io.quarkus.security.ForbiddenException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.any
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class SequenceAuthorizationTest
{
    private val userId: UUID = UUID.randomUUID()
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

    private fun makeSequence(): SequenceDefinition = SequenceDefinition().apply {
        this.organizationId = UUID.randomUUID()
        this.name = "Test Seq"
        this.key = "TEST_KEY"
    }

    private fun makeSequenceService(
        authSvc: AuthorizationService = makeAuthService(),
        factory: AuthorizationContextFactory = makeFactory(),
        roleService: UserRoleService = makeRoleService(),
        repo: SequenceDefinitionRepository = mock(),
    ): SequenceDefinitionService = SequenceDefinitionService(
        repository = repo,
        authorizationService = authSvc,
        authorizationContextFactory = factory,
        userRoleService = roleService,
        variableSubscriptionGuard = mock<VariableSubscriptionGuard>(),
    )

    @Test
    fun `SequenceDefinitionService listSequences - no active org returns empty list`()
    {
        val svc = makeSequenceService(factory = makeFactory(AuthorizationContext.ANONYMOUS))
        assertEquals(emptyList<Any>(), svc.listSequences())
    }

    @Test
    fun `SequenceDefinitionService getSequence - SEQUENCE_VIEW denied`()
    {
        val seq = makeSequence()
        val repo = mock<SequenceDefinitionRepository>()
        whenever(repo.findById(seq.id)).thenReturn(seq)

        val svc = makeSequenceService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> { svc.getSequence(seq.id) }
    }

    @Test
    fun `SequenceDefinitionService getSequence - SEQUENCE_VIEW allowed`()
    {
        val seq = makeSequence()
        val repo = mock<SequenceDefinitionRepository>()
        whenever(repo.findById(seq.id)).thenReturn(seq)

        val svc = makeSequenceService(authSvc = makeAuthService(Action.SEQUENCE_VIEW), repo = repo)
        val dto = svc.getSequence(seq.id)
        assertEquals("Test Seq", dto.name)
    }

    @Test
    fun `SequenceDefinitionService getSequence - APP_ADMIN does not bypass access check`()
    {
        val seq = makeSequence()
        val repo = mock<SequenceDefinitionRepository>()
        whenever(repo.findById(seq.id)).thenReturn(seq)

        val svc = makeSequenceService(
            authSvc = makeAuthService(),
            roleService = makeRoleService(appAdmin = true),
            repo = repo,
        )
        assertThrows<ForbiddenException> { svc.getSequence(seq.id) }
    }

    @Test
    fun `SequenceDefinitionService updateSequence - SEQUENCE_EDIT denied`()
    {
        val seq = makeSequence()
        val repo = mock<SequenceDefinitionRepository>()
        whenever(repo.findById(seq.id)).thenReturn(seq)

        val svc = makeSequenceService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateSequence(seq.id, UpdateSequenceRequest(name = "Updated"), AdminApprovalContext())
        }
    }
}
