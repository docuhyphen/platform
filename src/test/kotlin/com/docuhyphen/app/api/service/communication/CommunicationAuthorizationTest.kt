package com.docuhyphen.app.api.service.communication

import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.UpdateCommunicationRequest
import com.docuhyphen.app.api.model.entity.Communication
import com.docuhyphen.app.api.model.entity.CommunicationScope
import com.docuhyphen.app.api.repository.communication.CommunicationRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.subscription.OrganizationFeatureSubscriptionGuard
import com.docuhyphen.app.api.service.user.AppUserLookupService
import io.quarkus.security.ForbiddenException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.any
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class CommunicationAuthorizationTest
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

    private fun makeUnauthFactory(): AuthorizationContextFactory
    {
        val f = mock<AuthorizationContextFactory>()
        whenever(f.currentPrincipal()).thenReturn(null)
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

    private fun makeCommunication(
        scope: CommunicationScope,
        createdBy: UUID? = userId,
    ): Communication = Communication().apply {
        this.scope = scope
        this.createdByAppUserId = createdBy
        this.name = "Test Comm"
        this.subject = "Subject"
        this.body = "Body"
    }

    private fun makeCommunicationService(
        authSvc: AuthorizationService = makeAuthService(),
        factory: AuthorizationContextFactory = makeFactory(),
        roleService: UserRoleService = makeRoleService(),
        repo: CommunicationRepository = mock(),
    ): CommunicationService = CommunicationService(
        repository = repo,
        appUserLookupService = AppUserLookupService(mock()),
        organizationLookupService = OrganizationLookupService(mock()),
        communicationResolver = mock(),
        authorizationService = authSvc,
        authorizationContextFactory = factory,
        userRoleService = roleService,
        subscriptionGuard = mock<OrganizationFeatureSubscriptionGuard>(),
    )

    @Test
    fun `CommunicationService getTemplate - unauthenticated throws ForbiddenException`()
    {
        val comm = makeCommunication(CommunicationScope.ORG)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(factory = makeUnauthFactory(), repo = repo)
        assertThrows<ForbiddenException> { svc.getTemplate(comm.id) }
    }

    @Test
    fun `CommunicationService getTemplate - PERSONAL non-owner denied`()
    {
        val comm = makeCommunication(CommunicationScope.PERSONAL, createdBy = otherUserId)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(repo = repo)
        assertThrows<ForbiddenException> { svc.getTemplate(comm.id) }
    }

    @Test
    fun `CommunicationService getTemplate - PERSONAL owner can access`()
    {
        val comm = makeCommunication(CommunicationScope.PERSONAL, createdBy = userId)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(repo = repo)
        val dto = svc.getTemplate(comm.id)
        assertEquals("Test Comm", dto.name)
    }

    @Test
    fun `CommunicationService getTemplate - ORG COMMUNICATION_VIEW denied`()
    {
        val comm = makeCommunication(CommunicationScope.ORG)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> { svc.getTemplate(comm.id) }
    }

    @Test
    fun `CommunicationService getTemplate - ORG COMMUNICATION_VIEW allowed`()
    {
        val comm = makeCommunication(CommunicationScope.ORG)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(authSvc = makeAuthService(Action.COMMUNICATION_VIEW), repo = repo)
        val dto = svc.getTemplate(comm.id)
        assertEquals("Test Comm", dto.name)
    }

    @Test
    fun `CommunicationService getTemplate - PLATFORM open to any authenticated user`()
    {
        val comm = makeCommunication(CommunicationScope.PLATFORM)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(authSvc = makeAuthService(), repo = repo)
        val dto = svc.getTemplate(comm.id)
        assertEquals("Test Comm", dto.name)
    }

    @Test
    fun `CommunicationService getTemplate - APP_ADMIN does not bypass PERSONAL ownership check`()
    {
        val comm = makeCommunication(CommunicationScope.PERSONAL, createdBy = otherUserId)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(roleService = makeRoleService(appAdmin = true), repo = repo)
        assertThrows<ForbiddenException> { svc.getTemplate(comm.id) }
    }

    @Test
    fun `CommunicationService updateTemplate - PERSONAL non-owner denied`()
    {
        val comm = makeCommunication(CommunicationScope.PERSONAL, createdBy = otherUserId)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateTemplate(comm.id, UpdateCommunicationRequest(name = "New Name"))
        }
    }

    @Test
    fun `CommunicationService updateTemplate - ORG COMMUNICATION_EDIT denied`()
    {
        val comm = makeCommunication(CommunicationScope.ORG)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateTemplate(comm.id, UpdateCommunicationRequest(name = "New Name"))
        }
    }

    @Test
    fun `CommunicationService updateTemplate - PLATFORM forbidden clone instead`()
    {
        val comm = makeCommunication(CommunicationScope.PLATFORM)
        val repo = mock<CommunicationRepository>()
        whenever(repo.findById(comm.id)).thenReturn(comm)

        val svc = makeCommunicationService(repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateTemplate(comm.id, UpdateCommunicationRequest(name = "New Name"))
        }
    }
}
