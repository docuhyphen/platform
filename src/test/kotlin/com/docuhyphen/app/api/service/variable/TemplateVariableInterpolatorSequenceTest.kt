package com.docuhyphen.app.api.service.variable

import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.variable.SequenceAllocation
import com.docuhyphen.app.api.model.variable.VariableResolutionContext
import jakarta.persistence.EntityManager
import jakarta.persistence.PersistenceException
import jakarta.persistence.StatementOrTypedQuery
import jakarta.persistence.TypedQuery
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.whenever
import java.time.Instant
import java.util.*

class TemplateVariableInterpolatorSequenceTest
{
    private val organizationId = UUID.randomUUID()

    private fun interpolatorReturning(vararg rows: Array<Any?>): TemplateVariableInterpolator
    {
        val typedQuery = mock<TypedQuery<Array<Any?>>>()
        whenever(typedQuery.setParameter(any<String>(), any<Any>())).thenReturn(typedQuery)
        whenever(typedQuery.resultList).thenReturn(rows.toList())
        val query = mock<StatementOrTypedQuery>()
        whenever(query.ofType(Array<Any?>::class.java)).thenReturn(typedQuery)
        val entityManager = mock<EntityManager>()
        whenever(entityManager.createNativeQuery(any<String>())).thenReturn(query)

        return interpolatorWith(entityManager)
    }

    private fun interpolatorWith(entityManager: EntityManager): TemplateVariableInterpolator
    {
        val interpolator = TemplateVariableInterpolator(mock(), mock())
        TemplateVariableInterpolator::class.java.getDeclaredField("entityManager").apply {
            isAccessible = true
            set(interpolator, entityManager)
        }
        return interpolator
    }

    private fun context(organization: Organization? = Organization().apply { id = organizationId }) =
        VariableResolutionContext(
            user = AppUser().apply { email = "member@process.test" },
            organization = organization,
            timestamp = Instant.parse("2026-03-04T05:06:07Z"),
        )

    @Test
    fun `allocation is null when no active sequence matches the key`()
    {
        val interpolator = interpolatorReturning()

        assertNull(interpolator.allocateSequence(organizationId, "SYNTHETIC_COUNTER"))
    }

    @Test
    fun `sequence token with no matching sequence stays in place and is reported unresolved`()
    {
        val interpolator = interpolatorReturning()

        val result = interpolator.interpolateWithSequences("Item {{SEQ:SYNTHETIC_COUNTER}} filed", context())

        assertEquals("Item {{SEQ:SYNTHETIC_COUNTER}} filed", result.resolved)
        assertEquals(listOf("SEQ:SYNTHETIC_COUNTER"), result.unresolvedTokens)
    }

    @Test
    fun `sequence token without an organization stays in place and issues no query`()
    {
        val entityManager = mock<EntityManager>()
        val interpolator = interpolatorWith(entityManager)

        val result = interpolator.interpolateWithSequences("Item {{SEQ:SYNTHETIC_COUNTER}} filed", context(null))

        assertEquals("Item {{SEQ:SYNTHETIC_COUNTER}} filed", result.resolved)
        assertEquals(listOf("SEQ:SYNTHETIC_COUNTER"), result.unresolvedTokens)
        verifyNoInteractions(entityManager)
    }

    @Test
    fun `sequence token stays in place and is reported unresolved when the allocation query fails`()
    {
        val entityManager = mock<EntityManager>()
        whenever(entityManager.createNativeQuery(any<String>())).thenThrow(PersistenceException("synthetic failure"))
        val interpolator = interpolatorWith(entityManager)

        val result = interpolator.interpolateWithSequences("A {{SEQ:SYNTHETIC_COUNTER}} B {{SEQ:OTHER}}", context())

        assertEquals("A {{SEQ:SYNTHETIC_COUNTER}} B {{SEQ:OTHER}}", result.resolved)
        assertEquals(listOf("SEQ:SYNTHETIC_COUNTER", "SEQ:OTHER"), result.unresolvedTokens)
    }

    @Test
    fun `sequence token allocates against the organization and the trimmed key`()
    {
        val typedQuery = mock<TypedQuery<Array<Any?>>>()
        whenever(typedQuery.setParameter(any<String>(), any<Any>())).thenReturn(typedQuery)
        whenever(typedQuery.resultList).thenReturn(listOf(arrayOf<Any?>(3L, 0, null, null)))
        val query = mock<StatementOrTypedQuery>()
        whenever(query.ofType(Array<Any?>::class.java)).thenReturn(typedQuery)
        val entityManager = mock<EntityManager>()
        whenever(entityManager.createNativeQuery(any<String>())).thenReturn(query)
        val interpolator = interpolatorWith(entityManager)

        val result = interpolator.interpolateWithSequences("No. {{ SEQ: SYNTHETIC_COUNTER }}", context())

        assertEquals("No. 3", result.resolved)
        verify(typedQuery).setParameter("orgId", organizationId)
        verify(typedQuery).setParameter("key", "SYNTHETIC_COUNTER")
    }

    @Test
    fun `allocated sequence value is zero padded and wrapped in prefix and suffix`()
    {
        val interpolator = interpolatorReturning(arrayOf(7L, 4, "REF-", "-Z"))

        val allocation = interpolator.allocateSequence(organizationId, "SYNTHETIC_COUNTER")

        assertEquals(SequenceAllocation("SYNTHETIC_COUNTER", 7L, "REF-0007-Z"), allocation)
    }

    @Test
    fun `allocated sequence value without padding or affixes renders the bare number`()
    {
        val interpolator = interpolatorReturning(arrayOf(12345L, 0, null, null))

        val allocation = interpolator.allocateSequence(organizationId, "SYNTHETIC_COUNTER")

        assertEquals("12345", allocation?.renderedValue)
    }

    @Test
    fun `allocated sequence value longer than the pad width is not truncated`()
    {
        val interpolator = interpolatorReturning(arrayOf(100000L, 2, "N", null))

        val allocation = interpolator.allocateSequence(organizationId, "SYNTHETIC_COUNTER")

        assertEquals("N100000", allocation?.renderedValue)
    }

    @Test
    fun `sequence token in a template renders with the same format as allocation`()
    {
        val interpolator = interpolatorReturning(arrayOf(42L, 5, null, "/A"))

        val result = interpolator.interpolateWithSequences("Item {{SEQ:SYNTHETIC_COUNTER}} filed", context())

        assertEquals("Item 00042/A filed", result.resolved)
        assertEquals(emptyList<String>(), result.unresolvedTokens)
    }
}
