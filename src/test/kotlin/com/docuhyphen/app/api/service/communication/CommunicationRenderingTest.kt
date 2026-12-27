package com.docuhyphen.app.api.service.communication

import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.communication.RenderedCommunication
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Communication
import com.docuhyphen.app.api.model.entity.CommunicationScope
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.variable.InterpolationResult
import com.docuhyphen.app.api.model.variable.VariableResolutionContext
import com.docuhyphen.app.api.repository.communication.CommunicationRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.subscription.OrganizationFeatureSubscriptionGuard
import com.docuhyphen.app.api.service.user.AppUserLookupService
import com.docuhyphen.app.api.service.variable.TemplateVariableInterpolator
import io.quarkus.security.ForbiddenException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.any
import org.mockito.kotlin.argumentCaptor
import org.mockito.kotlin.eq
import org.mockito.kotlin.inOrder
import org.mockito.kotlin.mock
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.verifyNoMoreInteractions
import org.mockito.kotlin.whenever
import java.time.Instant
import java.util.*

class CommunicationRenderingTest
{
    private enum class RenderingPath { SEQUENCES, PLAIN }

    private data class RenderingCase(val subject: String, val body: String, val expected: RenderingPath)

    private val cases = listOf(
        RenderingCase("Ref {{SEQ:K}}", "Hello {{NAME}}", RenderingPath.SEQUENCES),
        RenderingCase("Hello {{NAME}}", "Ref {{SEQ:K}}", RenderingPath.SEQUENCES),
        RenderingCase("Hello {{NAME}}", "Plain body", RenderingPath.PLAIN),
        RenderingCase("Ref {{ SEQ:K}}", "Body {{ SEQ:K}}", RenderingPath.PLAIN),
    )

    private val userId: UUID = UUID.randomUUID()
    private val organizationId: UUID = UUID.randomUUID()
    private val user = AppUser().apply { id = userId }
    private val organization = Organization().apply { id = organizationId }

    private fun interpolator(): TemplateVariableInterpolator =
        mock<TemplateVariableInterpolator>().also {
            whenever(it.interpolate(any(), any())).thenAnswer { invocation ->
                InterpolationResult("plain[${invocation.getArgument<String>(0)}]")
            }
            whenever(it.interpolateWithSequences(any(), any())).thenAnswer { invocation ->
                InterpolationResult("seq[${invocation.getArgument<String>(0)}]")
            }
        }

    private fun communication(
        subject: String,
        body: String,
        createdBy: UUID = userId,
    ) = Communication().apply {
        this.scope = CommunicationScope.PERSONAL
        this.createdByAppUserId = createdBy
        this.name = "Rendering Communication"
        this.subject = subject
        this.body = body
    }

    private fun repositoryWith(communication: Communication): CommunicationRepository =
        mock<CommunicationRepository>().also { whenever(it.findById(communication.id)).thenReturn(communication) }

    private fun communicationService(
        repository: CommunicationRepository,
        interpolator: TemplateVariableInterpolator,
    ): CommunicationService
    {
        val contextFactory = mock<AuthorizationContextFactory>()
        whenever(contextFactory.currentPrincipal()).thenReturn(PrincipalRef.user(userId))
        whenever(contextFactory.currentContext()).thenReturn(AuthorizationContext(activeOrgId = organizationId))
        val appUsers = mock<AppUserLookupService>()
        whenever(appUsers.findById(userId)).thenReturn(user)
        val organizations = mock<OrganizationLookupService>()
        whenever(organizations.findById(organizationId)).thenReturn(organization)
        return CommunicationService(
            repository = repository,
            appUserLookupService = appUsers,
            organizationLookupService = organizations,
            communicationResolver = CommunicationResolver(mock<CommunicationRepository>(), interpolator),
            authorizationService = mock<AuthorizationService>(),
            authorizationContextFactory = contextFactory,
            userRoleService = mock<UserRoleService>(),
            subscriptionGuard = mock<OrganizationFeatureSubscriptionGuard>(),
        )
    }

    private fun expectedRendering(case: RenderingCase): RenderedCommunication
    {
        val label = if (case.expected == RenderingPath.SEQUENCES) "seq" else "plain"
        return RenderedCommunication(subject = "$label[${case.subject}]", body = "$label[${case.body}]")
    }

    private fun verifySubjectThenBody(
        interpolator: TemplateVariableInterpolator,
        case: RenderingCase,
    ): List<VariableResolutionContext>
    {
        val contexts = argumentCaptor<VariableResolutionContext>()
        inOrder(interpolator) {
            if (case.expected == RenderingPath.SEQUENCES)
            {
                verify(interpolator).interpolateWithSequences(eq(case.subject), contexts.capture())
                verify(interpolator).interpolateWithSequences(eq(case.body), contexts.capture())
            }
            else
            {
                verify(interpolator).interpolate(eq(case.subject), contexts.capture())
                verify(interpolator).interpolate(eq(case.body), contexts.capture())
            }
        }
        verifyNoMoreInteractions(interpolator)
        return contexts.allValues
    }

    @Test
    fun `preview renders subject then body through one interpolator method chosen by the SEQ marker`()
    {
        cases.forEach { case ->
            val interpolator = interpolator()
            val communication = communication(case.subject, case.body)
            val sampleVariables = mapOf("NAME" to "Sample Name")
            val before = Instant.now()

            val rendered = communicationService(repositoryWith(communication), interpolator)
                .preview(communication.id, sampleVariables)

            val after = Instant.now()
            assertEquals(expectedRendering(case), rendered, case.toString())
            verifySubjectThenBody(interpolator, case).forEach { context ->
                assertSame(user, context.user, case.toString())
                assertSame(organization, context.organization, case.toString())
                assertEquals(sampleVariables, context.overrides, case.toString())
                assertTrue(!context.timestamp.isBefore(before) && !context.timestamp.isAfter(after), case.toString())
            }
        }
    }

    @Test
    fun `preview checks read access before rendering`()
    {
        val interpolator = interpolator()
        val communication = communication("Ref {{SEQ:K}}", "Body", createdBy = UUID.randomUUID())

        assertThrows<ForbiddenException> {
            communicationService(repositoryWith(communication), interpolator).preview(communication.id, emptyMap())
        }
        verifyNoInteractions(interpolator)
    }

    @Test
    fun `resolve renders subject then body through one interpolator method chosen by the SEQ marker`()
    {
        cases.forEach { case ->
            val interpolator = interpolator()
            val communication = communication(case.subject, case.body)
            val context = VariableResolutionContext(
                user = user,
                organization = organization,
                timestamp = Instant.parse("2026-01-02T03:04:05Z"),
                overrides = mapOf("BASE" to "base", "SHARED" to "base"),
            )

            val rendered = CommunicationResolver(repositoryWith(communication), interpolator)
                .resolve(communication.id.toString(), mapOf("SHARED" to "subject", "EXTRA" to "subject"), context)

            assertEquals(expectedRendering(case), rendered, case.toString())
            verifySubjectThenBody(interpolator, case).forEach { passed ->
                assertEquals(
                    context.copy(overrides = mapOf("BASE" to "base", "SHARED" to "subject", "EXTRA" to "subject")),
                    passed,
                    case.toString(),
                )
            }
        }
    }

    @Test
    fun `resolve returns null without rendering for a missing, invalid, inactive or deleted communication`()
    {
        val context = VariableResolutionContext(user = user, organization = null, timestamp = Instant.EPOCH)
        val inactive = communication("Ref {{SEQ:K}}", "Body").apply { isActive = false }
        val deleted = communication("Ref {{SEQ:K}}", "Body").apply { isDeleted = true }
        val repository = mock<CommunicationRepository>()
        whenever(repository.findById(inactive.id)).thenReturn(inactive)
        whenever(repository.findById(deleted.id)).thenReturn(deleted)
        val interpolator = interpolator()
        val resolver = CommunicationResolver(repository, interpolator)

        listOf(null, "not-a-communication-id", UUID.randomUUID().toString(), inactive.id.toString(), deleted.id.toString())
            .forEach { id -> assertNull(resolver.resolve(id, emptyMap(), context), id.toString()) }
        verifyNoInteractions(interpolator)
    }
}
