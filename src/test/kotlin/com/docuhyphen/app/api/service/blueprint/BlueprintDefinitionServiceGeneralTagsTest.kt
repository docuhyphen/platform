package com.docuhyphen.app.api.service.blueprint

import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.CreateBlueprintRequest
import com.docuhyphen.app.api.model.dto.UpdateBlueprintRequest
import com.docuhyphen.app.api.model.entity.BlueprintDefinition
import com.docuhyphen.app.api.model.entity.BlueprintScope
import com.docuhyphen.app.api.repository.blueprint.BlueprintDefinitionRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class BlueprintDefinitionServiceGeneralTagsTest
{
    private val principalId = UUID.randomUUID()
    private val organizationId = UUID.randomUUID()
    private val repository = mock<BlueprintDefinitionRepository>()

    private val service = BlueprintDefinitionService(
        repository = repository,
        defaultsService = mock(),
        adminActionGuardService = mock(),
        authorizationService = mock(),
        authorizationContextFactory = mock<AuthorizationContextFactory>().also {
            whenever(it.currentPrincipal()).thenReturn(PrincipalRef.user(principalId))
            whenever(it.currentContext()).thenReturn(AuthorizationContext(activeOrgId = organizationId))
        },
        userRoleService = mock<UserRoleService>(),
        blueprintSubscriptionGuard = mock(),
        templateReferenceService = mock(),
    )

    private val storedTagCases: List<Pair<String, List<String>>> = listOf(
        "[]" to emptyList(),
        """["beta","alpha","beta"]""" to listOf("beta", "alpha", "beta"),
        """["Alpha"]""" to listOf("Alpha"),
        """[""]""" to listOf(""),
        """ ["alpha"] """ to listOf("alpha"),
        """["\u00e9"]""" to listOf("\u00e9"),
        "" to emptyList(),
        "not json" to emptyList(),
        "null" to emptyList(),
        """["alpha",null]""" to emptyList(),
        "[1,true]" to emptyList(),
        """{"alpha":1}""" to emptyList(),
        """["alpha",]""" to emptyList(),
        "['alpha']" to emptyList(),
    )

    private fun blueprint(storedTags: String) = BlueprintDefinition().apply {
        scope = BlueprintScope.PERSONAL
        createdByAppUserId = principalId
        name = "Tagged Blueprint"
        configJson = "{}"
        generalTags = storedTags
    }

    @Test
    fun `create stores tags as JSON array text`()
    {
        whenever(repository.save(any())).thenAnswer { it.getArgument(0) }
        val tags = listOf("beta", "alpha", "beta", "quo\"te", "\u00e9t\u00e9")

        val tagged = service.createBlueprint(
            CreateBlueprintRequest(name = "Tagged", configJson = "{}", generalTags = tags),
            AdminApprovalContext(),
        )
        val untagged = service.createBlueprint(CreateBlueprintRequest(name = "Plain", configJson = "{}"), AdminApprovalContext())

        val saved = argumentCaptor<BlueprintDefinition>()
        verify(repository, times(2)).save(saved.capture())
        assertEquals("[\"beta\",\"alpha\",\"beta\",\"quo\\\"te\",\"\u00e9t\u00e9\"]", saved.firstValue.generalTags)
        assertEquals("[]", saved.secondValue.generalTags)
        assertEquals(tags, tagged.generalTags)
        assertEquals(emptyList<String>(), untagged.generalTags)
    }

    @Test
    fun `update replaces stored tags only when tags are given`()
    {
        val existing = blueprint("""["old"]""")
        whenever(repository.findById(existing.id)).thenReturn(existing)
        whenever(repository.update(any())).thenAnswer { it.getArgument(0) }

        service.updateBlueprint(existing.id, UpdateBlueprintRequest(name = "Renamed"), AdminApprovalContext())
        val unchanged = existing.generalTags
        val replaced = service.updateBlueprint(
            existing.id,
            UpdateBlueprintRequest(generalTags = listOf("new")),
            AdminApprovalContext(),
        )
        val replacedText = existing.generalTags
        service.updateBlueprint(existing.id, UpdateBlueprintRequest(generalTags = emptyList()), AdminApprovalContext())

        assertEquals("""["old"]""", unchanged)
        assertEquals("""["new"]""", replacedText)
        assertEquals(listOf("new"), replaced.generalTags)
        assertEquals("[]", existing.generalTags)
    }

    @Test
    fun `list filters by exact tag and returns decoded stored tags`()
    {
        val rows = storedTagCases.map { blueprint(it.first) }
        whenever(repository.findAllAccessibleForCaller(principalId, organizationId, false)).thenReturn(rows)

        val filtered = service.listBlueprints(null, "alpha", null)
        val all = service.listBlueprints(null, null, null)

        assertEquals(listOf(rows[1].id, rows[4].id), filtered.map { it.id })
        assertEquals(storedTagCases.map { it.second }, all.map { it.generalTags })
    }
}
