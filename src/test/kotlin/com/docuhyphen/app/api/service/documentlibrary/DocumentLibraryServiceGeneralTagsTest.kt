package com.docuhyphen.app.api.service.documentlibrary

import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.CreateDocumentLibraryEntryRequest
import com.docuhyphen.app.api.model.dto.UpdateDocumentLibraryEntryRequest
import com.docuhyphen.app.api.model.entity.BlueprintScope
import com.docuhyphen.app.api.model.entity.DocumentLibraryEntry
import com.docuhyphen.app.api.repository.documentlibrary.DocumentLibraryRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class DocumentLibraryServiceGeneralTagsTest
{
    private val principalId = UUID.randomUUID()
    private val organizationId = UUID.randomUUID()
    private val repository = mock<DocumentLibraryRepository>()

    private val service = DocumentLibraryService(
        repository = repository,
        fileStorageService = mock(),
        authorizationService = mock(),
        authorizationContextFactory = mock<AuthorizationContextFactory>().also {
            whenever(it.currentPrincipal()).thenReturn(PrincipalRef.user(principalId))
            whenever(it.currentContext()).thenReturn(AuthorizationContext(activeOrgId = organizationId))
        },
        userRoleService = mock<UserRoleService>(),
        auditRecorder = mock(),
        documentLibrarySubscriptionGuard = mock(),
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

    private fun entry(storedTags: String) = DocumentLibraryEntry().apply {
        scope = BlueprintScope.PERSONAL
        createdByAppUserId = principalId
        title = "Tagged Document"
        generalTags = storedTags
    }

    @Test
    fun `create stores tags as JSON array text`()
    {
        whenever(repository.save(any())).thenAnswer { it.getArgument(0) }
        val tags = listOf("beta", "alpha", "beta", "quo\"te", "\u00e9t\u00e9")

        val tagged = service.createEntry(CreateDocumentLibraryEntryRequest(title = "Tagged", generalTags = tags))
        val untagged = service.createEntry(CreateDocumentLibraryEntryRequest(title = "Plain"))

        val saved = argumentCaptor<DocumentLibraryEntry>()
        verify(repository, times(2)).save(saved.capture())
        assertEquals("[\"beta\",\"alpha\",\"beta\",\"quo\\\"te\",\"\u00e9t\u00e9\"]", saved.firstValue.generalTags)
        assertEquals("[]", saved.secondValue.generalTags)
        assertEquals(tags, tagged.generalTags)
        assertEquals(emptyList<String>(), untagged.generalTags)
    }

    @Test
    fun `update replaces stored tags only when tags are given`()
    {
        val existing = entry("""["old"]""")
        whenever(repository.findById(existing.id)).thenReturn(existing)
        whenever(repository.update(any())).thenAnswer { it.getArgument(0) }

        service.updateEntry(existing.id, UpdateDocumentLibraryEntryRequest(title = "Renamed"))
        val unchanged = existing.generalTags
        val replaced = service.updateEntry(existing.id, UpdateDocumentLibraryEntryRequest(generalTags = listOf("new")))
        val replacedText = existing.generalTags
        service.updateEntry(existing.id, UpdateDocumentLibraryEntryRequest(generalTags = emptyList()))

        assertEquals("""["old"]""", unchanged)
        assertEquals("""["new"]""", replacedText)
        assertEquals(listOf("new"), replaced.generalTags)
        assertEquals("[]", existing.generalTags)
    }

    @Test
    fun `list filters by exact tag and returns decoded stored tags`()
    {
        val rows = storedTagCases.map { entry(it.first) }
        whenever(repository.findAllAccessibleForCaller(principalId, organizationId, false)).thenReturn(rows)

        val filtered = service.listEntries(null, "alpha")
        val all = service.listEntries(null, null)

        assertEquals(listOf(rows[1].id, rows[4].id), filtered.map { it.id })
        assertEquals(storedTagCases.map { it.second }, all.map { it.generalTags })
    }

    @Test
    fun `get returns decoded stored tags`()
    {
        val rows = storedTagCases.map { entry(it.first) }
        rows.forEach { whenever(repository.findById(it.id)).thenReturn(it) }

        assertEquals(storedTagCases.map { it.second }, rows.map { service.getEntry(it.id).generalTags })
    }
}
