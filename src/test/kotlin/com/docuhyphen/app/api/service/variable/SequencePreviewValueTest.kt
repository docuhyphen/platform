package com.docuhyphen.app.api.service.variable

import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.Decision
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.dto.SequenceDefinitionDto
import com.docuhyphen.app.api.model.dto.UpdateSequenceRequest
import com.docuhyphen.app.api.model.entity.SequenceDefinition
import com.docuhyphen.app.api.model.entity.SequenceResetPeriod
import com.docuhyphen.app.api.repository.variable.SequenceDefinitionRepository
import com.docuhyphen.app.api.repository.variable.VariableDefinitionRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.sql.Timestamp
import java.time.Instant
import java.util.*

class SequencePreviewValueTest
{
    private val principalId = UUID.randomUUID()
    private val organizationId = UUID.randomUUID()
    private val repository = mock<SequenceDefinitionRepository>()

    private val service = SequenceDefinitionService(
        repository = repository,
        authorizationService = mock<AuthorizationService>().also {
            whenever(it.authorize(any(), any(), any(), any())).thenReturn(Decision.Allow())
        },
        authorizationContextFactory = mock<AuthorizationContextFactory>().also {
            whenever(it.currentPrincipal()).thenReturn(PrincipalRef.user(principalId))
            whenever(it.currentContext()).thenReturn(AuthorizationContext(activeOrgId = organizationId))
        },
        userRoleService = mock<UserRoleService>(),
        variableSubscriptionGuard = mock<VariableSubscriptionGuard>(),
    )

    private fun sequence(
        currentValue: Long,
        padWidth: Int,
        prefix: String?,
        suffix: String?,
        isActive: Boolean = true,
    ) = SequenceDefinition().apply {
        this.organizationId = this@SequencePreviewValueTest.organizationId
        this.name = "Synthetic Counter"
        this.key = "SYNTHETIC_COUNTER"
        this.currentValue = currentValue
        this.padWidth = padWidth
        this.prefix = prefix
        this.suffix = suffix
        this.isActive = isActive
        this.resetPeriod = SequenceResetPeriod.MONTHLY
        this.lastResetAt = Timestamp.from(Instant.parse("2026-01-01T00:00:00Z"))
        this.createdByAppUserId = principalId
        this.createdAt = Timestamp.from(Instant.parse("2025-12-01T10:00:00Z"))
    }

    @Test
    fun `read sequence maps every field and previews the next padded value`()
    {
        val stored = sequence(currentValue = 41L, padWidth = 3, prefix = "N", suffix = null)
        whenever(repository.findById(stored.id)).thenReturn(stored)

        val dto = service.getSequence(stored.id)

        assertEquals(
            SequenceDefinitionDto(
                id = stored.id,
                organizationId = organizationId,
                name = "Synthetic Counter",
                key = "SYNTHETIC_COUNTER",
                currentValue = 41L,
                padWidth = 3,
                prefix = "N",
                suffix = null,
                resetPeriod = "MONTHLY",
                lastResetAt = Timestamp.from(Instant.parse("2026-01-01T00:00:00Z")),
                isActive = true,
                createdByAppUserId = principalId,
                createdAt = Timestamp.from(Instant.parse("2025-12-01T10:00:00Z")),
                previewValue = "N042",
            ),
            dto,
        )
    }

    @Test
    fun `preview does not truncate a value wider than the pad width`()
    {
        val stored = sequence(currentValue = 99999L, padWidth = 2, prefix = null, suffix = "-Z")
        whenever(repository.findById(stored.id)).thenReturn(stored)

        assertEquals("100000-Z", service.getSequence(stored.id).previewValue)
    }

    @Test
    fun `update clamps negative padding and clears blank affixes before previewing`()
    {
        val stored = sequence(currentValue = 7L, padWidth = 3, prefix = "A", suffix = "B")
        whenever(repository.findById(stored.id)).thenReturn(stored)
        whenever(repository.update(any())).thenAnswer { it.getArgument(0) }

        val dto = service.updateSequence(
            stored.id,
            UpdateSequenceRequest(padWidth = -2, prefix = " ", suffix = ""),
            AdminApprovalContext(),
        )

        assertEquals(0, dto.padWidth)
        assertEquals(null, dto.prefix)
        assertEquals(null, dto.suffix)
        assertEquals("8", dto.previewValue)
    }

    @Test
    fun `reset previews the first value again`()
    {
        val stored = sequence(currentValue = 250L, padWidth = 4, prefix = "R-", suffix = null)
        whenever(repository.findById(stored.id)).thenReturn(stored)
        whenever(repository.update(any())).thenAnswer { it.getArgument(0) }

        val dto = service.resetCounter(stored.id, AdminApprovalContext())

        assertEquals(0L, dto.currentValue)
        assertNotNull(dto.lastResetAt)
        assertEquals("R-0001", dto.previewValue)
    }

    @Test
    fun `list maps each sequence with its preview`()
    {
        val active = sequence(currentValue = 0L, padWidth = 2, prefix = "L", suffix = null)
        val inactive = sequence(currentValue = 9L, padWidth = 0, prefix = null, suffix = null, isActive = false)
        whenever(repository.findAllByOrganizationIdAndIsDeletedFalse(organizationId))
            .thenReturn(listOf(active, inactive))

        assertEquals(listOf("L01", "10"), service.listSequences().map { it.previewValue })
        assertEquals(listOf("L01"), service.listSequences(isActive = true).map { it.previewValue })
    }

    @Test
    fun `available variables expose active sequences with their preview`()
    {
        val active = sequence(currentValue = 3L, padWidth = 3, prefix = "V", suffix = "!")
        val inactive = sequence(currentValue = 5L, padWidth = 0, prefix = null, suffix = null, isActive = false)
        whenever(repository.findAllByOrganizationIdAndIsDeletedFalse(organizationId))
            .thenReturn(listOf(active, inactive))
        val variables = mock<VariableDefinitionRepository>()
        whenever(variables.findByScopeAndOrganizationIdAndIsDeletedFalse(any(), any())).thenReturn(emptyList())
        whenever(variables.findByScopeAndCreatedByAppUserIdAndIsDeletedFalse(any(), any())).thenReturn(emptyList())

        val available = AvailableVariablesService(repository, variables)
            .getAvailableVariables(principalId, organizationId)

        assertEquals(listOf(active.id), available.sequences.map { it.id })
        assertEquals("V004!", available.sequences.single().previewValue)
    }
}
