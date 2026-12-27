package com.docuhyphen.app.api.service.communication

import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.CreateCommunicationRequest
import com.docuhyphen.app.api.model.dto.UpdateCommunicationRequest
import com.docuhyphen.app.api.model.entity.Communication
import com.docuhyphen.app.api.model.entity.CommunicationScope
import com.docuhyphen.app.api.repository.communication.CommunicationRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class CommunicationServiceGeneralTagsTest
{
    private val principalId = UUID.randomUUID()
    private val organizationId = UUID.randomUUID()
    private val repository = mock<CommunicationRepository>()

    private val service = CommunicationService(
        repository = repository,
        appUserLookupService = mock(),
        organizationLookupService = mock(),
        communicationResolver = mock(),
        authorizationService = mock(),
        authorizationContextFactory = mock<AuthorizationContextFactory>().also {
            whenever(it.currentPrincipal()).thenReturn(PrincipalRef.user(principalId))
            whenever(it.currentContext()).thenReturn(AuthorizationContext(activeOrgId = organizationId))
        },
        userRoleService = mock<UserRoleService>(),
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

    private fun communication(storedTags: String) = Communication().apply {
        scope = CommunicationScope.PERSONAL
        createdByAppUserId = principalId
        name = "Tagged Communication"
        subject = "Subject"
        body = "Body"
        generalTags = storedTags
    }

    @Test
    fun `create stores tags as JSON array text`()
    {
        whenever(repository.save(any())).thenAnswer { it.getArgument(0) }
        val tags = listOf("beta", "alpha", "beta", "quo\"te", "\u00e9t\u00e9")

        val tagged = service.createTemplate(
            CreateCommunicationRequest(name = "Tagged", subject = "Subject", body = "Body", generalTags = tags)
        )
        val untagged = service.createTemplate(CreateCommunicationRequest(name = "Plain", subject = "Subject", body = "Body"))

        val saved = argumentCaptor<Communication>()
        verify(repository, times(2)).save(saved.capture())
        assertEquals("[\"beta\",\"alpha\",\"beta\",\"quo\\\"te\",\"\u00e9t\u00e9\"]", saved.firstValue.generalTags)
        assertEquals("[]", saved.secondValue.generalTags)
        assertEquals(tags, tagged.generalTags)
        assertEquals(emptyList<String>(), untagged.generalTags)
    }

    @Test
    fun `update replaces stored tags only when tags are given`()
    {
        val existing = communication("""["old"]""")
        whenever(repository.findById(existing.id)).thenReturn(existing)
        whenever(repository.update(any())).thenAnswer { it.getArgument(0) }

        service.updateTemplate(existing.id, UpdateCommunicationRequest(name = "Renamed"))
        val unchanged = existing.generalTags
        val replaced = service.updateTemplate(existing.id, UpdateCommunicationRequest(generalTags = listOf("new")))
        val replacedText = existing.generalTags
        service.updateTemplate(existing.id, UpdateCommunicationRequest(generalTags = emptyList()))

        assertEquals("""["old"]""", unchanged)
        assertEquals("""["new"]""", replacedText)
        assertEquals(listOf("new"), replaced.generalTags)
        assertEquals("[]", existing.generalTags)
    }

    @Test
    fun `list filters by exact tag and returns decoded stored tags`()
    {
        val rows = storedTagCases.map { communication(it.first) }
        whenever(repository.findAllAccessibleForCaller(principalId, organizationId, false)).thenReturn(rows)

        val filtered = service.listTemplates(null, "alpha", null)
        val all = service.listTemplates(null, null, null)

        assertEquals(listOf(rows[1].id, rows[4].id), filtered.map { it.id })
        assertEquals(storedTagCases.map { it.second }, all.map { it.generalTags })
    }
}
