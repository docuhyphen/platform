package com.docuhyphen.app.api.service.subscription

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.dto.SubscriptionTrialRequestCreateRequest
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Application
import com.docuhyphen.app.api.model.entity.AuthToken
import com.docuhyphen.app.api.model.subscription.CurrentSubscriptionTrialRequest
import com.docuhyphen.app.api.model.subscription.SubscriptionTrialRequestView
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import io.quarkus.security.ForbiddenException
import io.quarkus.security.UnauthorizedException
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.verifyNoMoreInteractions
import org.mockito.kotlin.whenever
import java.util.UUID

class SelfServiceSubscriptionTrialRequestEligibilityTest
{
    private val ineligibleMessage = "Only registered users can request subscription trials"

    private class Fixture(caller: AppUser?, activeOrganizationId: UUID? = null)
    {
        val authTokenContext = AuthTokenContext().apply {
            authToken = AuthToken().apply { appUser = caller }
            this.activeOrganizationId = activeOrganizationId
        }
        val authorizationService = mock<AuthorizationService>()
        val authorizationContextFactory = mock<AuthorizationContextFactory>()
        val requestService = mock<SubscriptionTrialRequestService>()
        val authAuditService = mock<AuthAuditService>()
        val service = SelfServiceSubscriptionTrialRequestService(
            authTokenContext,
            authorizationService,
            authorizationContextFactory,
            requestService,
            authAuditService,
        )

        fun verifyNothingElseCalled()
        {
            verifyNoInteractions(authorizationService, authorizationContextFactory, requestService, authAuditService)
        }
    }

    private fun account(temporary: Boolean = false, application: Boolean = false): AppUser = AppUser().apply {
        id = UUID.randomUUID()
        email = "trial-requester-${id.toString().take(8)}@process.test"
        isTemporary = temporary
        this.application = if (application) Application() else null
    }

    private val calls: List<Pair<String, (SelfServiceSubscriptionTrialRequestService) -> Unit>> = listOf(
        "create" to { service -> service.create(SubscriptionTrialRequestCreateRequest("Synthetic note")) },
        "current" to { service -> service.current() },
    )

    @Test
    fun `a caller without an account is refused as unauthenticated before any other work`()
    {
        calls.forEach { (label, call) ->
            val fixture = Fixture(caller = null, activeOrganizationId = UUID.randomUUID())

            val error = assertThrows(UnauthorizedException::class.java, { call(fixture.service) }, label)

            assertEquals("Authentication is required", error.message, label)
            fixture.verifyNothingElseCalled()
        }
    }

    @Test
    fun `a temporary or application account is refused before any other work`()
    {
        val callers = listOf(
            "temporary" to { account(temporary = true) },
            "application" to { account(application = true) },
            "temporary application" to { account(temporary = true, application = true) },
        )
        callers.forEach { (callerLabel, caller) ->
            listOf(null, UUID.randomUUID()).forEach { organizationId ->
                calls.forEach { (callLabel, call) ->
                    val label = "$callerLabel / $callLabel / organization=${organizationId != null}"
                    val fixture = Fixture(caller(), organizationId)

                    val error = assertThrows(ForbiddenException::class.java, { call(fixture.service) }, label)

                    assertEquals(ineligibleMessage, error.message, label)
                    fixture.verifyNothingElseCalled()
                }
            }
        }
    }

    @Test
    fun `a registered individual account reads its own current trial request`()
    {
        val caller = account()
        val fixture = Fixture(caller)
        val current = mock<CurrentSubscriptionTrialRequest>()
        whenever(fixture.requestService.current(SubscriptionOwnerType.USER, caller.id)).thenReturn(current)

        assertSame(current, fixture.service.current())

        verify(fixture.requestService).current(SubscriptionOwnerType.USER, caller.id)
        verifyNoMoreInteractions(fixture.requestService)
        verifyNoInteractions(fixture.authorizationService, fixture.authorizationContextFactory, fixture.authAuditService)
    }

    @Test
    fun `a registered individual account creates its own trial request`()
    {
        val caller = account()
        val fixture = Fixture(caller)
        val view = mock<SubscriptionTrialRequestView>()
        whenever(fixture.requestService.create(SubscriptionOwnerType.USER, caller.id, caller.id, "Synthetic note"))
            .thenReturn(view)

        assertSame(view, fixture.service.create(SubscriptionTrialRequestCreateRequest("Synthetic note")))

        verify(fixture.requestService).create(SubscriptionOwnerType.USER, caller.id, caller.id, "Synthetic note")
        verify(fixture.authAuditService).emit(
            action = "SUBSCRIPTION_TRIAL_REQUEST_CREATE",
            outcome = "SUCCESS",
            actorId = caller.id,
            targetType = "USER",
            targetId = caller.id.toString(),
            reason = "Synthetic note",
        )
        verifyNoMoreInteractions(fixture.requestService, fixture.authAuditService)
        verifyNoInteractions(fixture.authorizationService, fixture.authorizationContextFactory)
    }
}
