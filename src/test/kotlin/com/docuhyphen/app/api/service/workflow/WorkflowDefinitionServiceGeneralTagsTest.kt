package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.WorkflowDefinition
import com.docuhyphen.app.api.model.entity.WorkflowScope
import com.docuhyphen.app.api.model.workflow.CreateWorkflowDefinitionRequest
import com.docuhyphen.app.api.model.workflow.UpdateWorkflowDefinitionRequest
import com.docuhyphen.app.api.model.workflow.WorkflowSpec
import com.docuhyphen.app.api.repository.workflow.WorkflowDefinitionRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class WorkflowDefinitionServiceGeneralTagsTest
{
    private val principalId = UUID.randomUUID()
    private val organizationId = UUID.randomUUID()
    private val definitionRepository = mock<WorkflowDefinitionRepository>()

    private val service = WorkflowDefinitionService(
        definitionRepository = definitionRepository,
        instanceRepository = mock(),
        triggerEventRepository = mock(),
        exchangeLookupService = mock(),
        authorizationService = mock(),
        authorizationContextFactory = mock<AuthorizationContextFactory>().also {
            whenever(it.currentPrincipal()).thenReturn(PrincipalRef.user(principalId))
            whenever(it.currentContext()).thenReturn(AuthorizationContext(activeOrgId = organizationId))
        },
        userRoleService = mock<UserRoleService>(),
        applicabilityEvaluator = mock(),
        workflowSpecValidator = mock(),
        auditRecorder = mock(),
        subscriptionGuard = mock(),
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

    private fun definition(storedTags: String) = WorkflowDefinition().apply {
        scope = WorkflowScope.PERSONAL
        createdByAppUserId = principalId
        name = "Tagged Workflow"
        triggerEvent = "process.tagged"
        stepsJson = WorkflowSpecJson.encode(WorkflowSpec())
        generalTags = storedTags
    }

    private fun createRequest(name: String, tags: List<String>? = null) = CreateWorkflowDefinitionRequest(
        name = name,
        triggerEvent = "process.tagged",
        stepsJson = WorkflowSpecJson.encode(WorkflowSpec()),
        generalTags = tags ?: emptyList(),
    )

    @Test
    fun `create stores tags as JSON array text`()
    {
        whenever(definitionRepository.save(any())).thenAnswer { it.getArgument(0) }
        val tags = listOf("beta", "alpha", "beta", "quo\"te", "\u00e9t\u00e9")

        val tagged = service.createDefinition(createRequest("Tagged", tags))
        val untagged = service.createDefinition(createRequest("Plain"))

        val saved = argumentCaptor<WorkflowDefinition>()
        verify(definitionRepository, times(2)).save(saved.capture())
        assertEquals("[\"beta\",\"alpha\",\"beta\",\"quo\\\"te\",\"\u00e9t\u00e9\"]", saved.firstValue.generalTags)
        assertEquals("[]", saved.secondValue.generalTags)
        assertEquals(tags, tagged.generalTags)
        assertEquals(emptyList<String>(), untagged.generalTags)
    }

    @Test
    fun `update replaces stored tags only when tags are given`()
    {
        val existing = definition("""["old"]""")
        whenever(definitionRepository.findById(existing.id)).thenReturn(existing)
        whenever(definitionRepository.update(any())).thenAnswer { it.getArgument(0) }

        service.updateDefinition(existing.id, UpdateWorkflowDefinitionRequest(name = "Renamed"))
        val unchanged = existing.generalTags
        val replaced = service.updateDefinition(existing.id, UpdateWorkflowDefinitionRequest(generalTags = listOf("new")))
        val replacedText = existing.generalTags
        service.updateDefinition(existing.id, UpdateWorkflowDefinitionRequest(generalTags = emptyList()))

        assertEquals("""["old"]""", unchanged)
        assertEquals("""["new"]""", replacedText)
        assertEquals(listOf("new"), replaced.generalTags)
        assertEquals("[]", existing.generalTags)
    }

    @Test
    fun `list filters by exact tag and returns decoded stored tags`()
    {
        val rows = storedTagCases.map { definition(it.first) }
        whenever(definitionRepository.findAllAccessibleForCaller(principalId, organizationId, false, false))
            .thenReturn(rows)

        val filtered = service.listDefinitions(null, "alpha", null, null)
        val all = service.listDefinitions(null, null, null, null)

        assertEquals(listOf(rows[1].id, rows[4].id), filtered.map { it.id })
        assertEquals(storedTagCases.map { it.second }, all.map { it.generalTags })
    }

    @Test
    fun `get returns decoded stored tags`()
    {
        val rows = storedTagCases.map { definition(it.first) }
        rows.forEach { whenever(definitionRepository.findById(it.id)).thenReturn(it) }

        assertEquals(storedTagCases.map { it.second }, rows.map { service.getDefinition(it.id).generalTags })
    }
}
