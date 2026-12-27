package com.docuhyphen.app.api.service.blueprint

import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.UpdateBlueprintRequest
import com.docuhyphen.app.api.model.entity.BlueprintDefinition
import com.docuhyphen.app.api.model.entity.BlueprintScope
import com.docuhyphen.app.api.repository.blueprint.BlueprintDefinitionRepository
import com.docuhyphen.app.api.repository.blueprint.BlueprintDocumentDefaultRepository
import com.docuhyphen.app.api.repository.blueprint.BlueprintParticipantDefaultRepository
import com.docuhyphen.app.api.repository.documentlibrary.DocumentLibraryRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.documentlibrary.DocumentLibraryEntryService
import io.quarkus.security.ForbiddenException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.any
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class BlueprintAuthorizationTest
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

    private fun makeBlueprint(
        scope: BlueprintScope,
        createdBy: UUID? = userId,
    ): BlueprintDefinition = BlueprintDefinition().apply {
        this.scope = scope
        this.createdByAppUserId = createdBy
        this.name = "Test Blueprint"
        this.configJson = "{}"
    }

    private fun makeBlueprintService(
        authSvc: AuthorizationService = makeAuthService(),
        factory: AuthorizationContextFactory = makeFactory(),
        roleService: UserRoleService = makeRoleService(),
        repo: BlueprintDefinitionRepository = mock(),
        docDefaultRepo: BlueprintDocumentDefaultRepository = mock(),
        participantDefaultRepo: BlueprintParticipantDefaultRepository = mock(),
    ): BlueprintDefinitionService = BlueprintDefinitionService(
        repository = repo,
        defaultsService = BlueprintDefaultsService(
            documentDefaultRepository = docDefaultRepo,
            participantDefaultRepository = participantDefaultRepo,
            fieldDefaultRepository = mock(),
            documentLibraryEntryService = DocumentLibraryEntryService(mock<DocumentLibraryRepository>()),
            schemaDefinitionService = mock(),
        ),
        adminActionGuardService = mock(),
        authorizationService = authSvc,
        authorizationContextFactory = factory,
        userRoleService = roleService,
        blueprintSubscriptionGuard = mock(),
        templateReferenceService = mock(),
    )

    @Test
    fun `BlueprintDefinitionService getBlueprint - PERSONAL non-owner denied`()
    {
        val bp = makeBlueprint(BlueprintScope.PERSONAL, createdBy = otherUserId)
        val repo = mock<BlueprintDefinitionRepository>()
        whenever(repo.findById(bp.id)).thenReturn(bp)

        val svc = makeBlueprintService(repo = repo)
        assertThrows<ForbiddenException> { svc.getBlueprint(bp.id) }
    }

    @Test
    fun `BlueprintDefinitionService getBlueprint - PERSONAL owner can access`()
    {
        val bp = makeBlueprint(BlueprintScope.PERSONAL, createdBy = userId)
        val repo = mock<BlueprintDefinitionRepository>()
        whenever(repo.findById(bp.id)).thenReturn(bp)
        val docRepo = mock<BlueprintDocumentDefaultRepository>()
        whenever(docRepo.findAllByBlueprintDefinitionId(any())).thenReturn(emptyList())
        val partRepo = mock<BlueprintParticipantDefaultRepository>()
        whenever(partRepo.findAllByBlueprintDefinitionId(any())).thenReturn(emptyList())

        val svc = makeBlueprintService(repo = repo, docDefaultRepo = docRepo, participantDefaultRepo = partRepo)
        val dto = svc.getBlueprint(bp.id)
        assertEquals("Test Blueprint", dto.name)
    }

    @Test
    fun `BlueprintDefinitionService getBlueprint - ORG BLUEPRINT_VIEW denied`()
    {
        val bp = makeBlueprint(BlueprintScope.ORG)
        val repo = mock<BlueprintDefinitionRepository>()
        whenever(repo.findById(bp.id)).thenReturn(bp)

        val svc = makeBlueprintService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> { svc.getBlueprint(bp.id) }
    }

    @Test
    fun `BlueprintDefinitionService getBlueprint - APP scope open to any authenticated user`()
    {
        val bp = makeBlueprint(BlueprintScope.APP)
        val repo = mock<BlueprintDefinitionRepository>()
        whenever(repo.findById(bp.id)).thenReturn(bp)
        val docRepo = mock<BlueprintDocumentDefaultRepository>()
        whenever(docRepo.findAllByBlueprintDefinitionId(any())).thenReturn(emptyList())
        val partRepo = mock<BlueprintParticipantDefaultRepository>()
        whenever(partRepo.findAllByBlueprintDefinitionId(any())).thenReturn(emptyList())

        val svc = makeBlueprintService(
            authSvc = makeAuthService(),
            repo = repo,
            docDefaultRepo = docRepo,
            participantDefaultRepo = partRepo,
        )
        val dto = svc.getBlueprint(bp.id)
        assertEquals("Test Blueprint", dto.name)
    }

    @Test
    fun `BlueprintDefinitionService updateBlueprint - APP-scoped forbidden clone instead`()
    {
        val bp = makeBlueprint(BlueprintScope.APP)
        val repo = mock<BlueprintDefinitionRepository>()
        whenever(repo.findById(bp.id)).thenReturn(bp)

        val svc = makeBlueprintService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateBlueprint(bp.id, UpdateBlueprintRequest(), AdminApprovalContext())
        }
    }

    @Test
    fun `BlueprintDefinitionService updateBlueprint - ORG BLUEPRINT_EDIT denied`()
    {
        val bp = makeBlueprint(BlueprintScope.ORG)
        val repo = mock<BlueprintDefinitionRepository>()
        whenever(repo.findById(bp.id)).thenReturn(bp)

        val svc = makeBlueprintService(authSvc = makeAuthService(), repo = repo)
        assertThrows<ForbiddenException> {
            svc.updateBlueprint(bp.id, UpdateBlueprintRequest(), AdminApprovalContext())
        }
    }
}
