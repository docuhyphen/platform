package com.docuhyphen.app.api.service.informationrequest.parent

import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import com.docuhyphen.app.api.model.entity.InformationRequest
import com.docuhyphen.app.api.model.informationrequest.InformationRequestAuditActor
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.model.informationrequest.lifecycle.InformationRequestMutation
import com.docuhyphen.app.api.model.informationrequest.lifecycle.InformationRequestState
import com.docuhyphen.app.api.repository.informationrequest.InformationRequestRepository
import com.docuhyphen.app.api.service.informationrequest.InformationRequestErrorCatalog
import com.docuhyphen.app.api.service.informationrequest.InformationRequestMutationGate
import com.docuhyphen.app.api.service.informationrequest.lifecycle.InformationRequestTransitionHistoryService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.mockito.kotlin.*
import java.sql.Timestamp
import java.time.Clock
import java.time.Instant
import java.util.*

class InformationRequestExchangeCompletionServiceTest {
    @Test
    fun `a request cancelled as its Exchange ends is recorded only with a captured audit record`() {
        val requests = mock<InformationRequestRepository>()
        val history = mock<InformationRequestTransitionHistoryService>()
        val exchange = Exchange().apply { status = ExchangeStatus.ACCEPTED_STARTED }
        val remaining = InformationRequest().apply {
            exchangeId = exchange.id
            state = InformationRequestState.ISSUED
            gatesExchangeClosure = false
        }
        whenever(requests.findForExchange(exchange.id)).thenReturn(listOf(remaining))
        whenever(requests.findRequestByIdForUpdate(remaining.id)).thenReturn(remaining)
        val actor = InformationRequestAuditActor.of(
            RequestAccessContext(
                PrincipalRef.user(UUID.randomUUID()),
                AuthorizationContext(sessionRef = "ending-session")
            ),
        )

        InformationRequestExchangeCompletionService(
            requestRepository = requests,
            transitionHistory = history,
            clockStopper = mock(),
            bootstrapLinks = mock(),
            gate = mock(),
            clock = Clock.systemUTC(),
        )
            .prepareEnding(exchange, actor, cancelRemaining = true)

        verify(history).record(check {
            assertEquals(InformationRequestMutation.CANCEL, it.mutation)
            assertTrue(it.requireAuditCapture)
        })
    }

    @Test
    fun `an ending confirmed later cancels no request created after its cancel authority was checked`() {
        val requests = mock<InformationRequestRepository>()
        val history = mock<InformationRequestTransitionHistoryService>()
        val exchange = Exchange().apply { status = ExchangeStatus.ACCEPTED_STARTED }
        val checkedAt = Instant.parse("2026-10-29T08:00:00Z")
        val covered = remaining(exchange, checkedAt.minusSeconds(60))
        val later = remaining(exchange, checkedAt.plusSeconds(60))
        whenever(requests.findForExchange(exchange.id)).thenReturn(listOf(covered, later))
        listOf(covered, later).forEach { whenever(requests.findRequestByIdForUpdate(it.id)).thenReturn(it) }
        val actor = InformationRequestAuditActor.of(
            RequestAccessContext(
                PrincipalRef.user(UUID.randomUUID()),
                AuthorizationContext(sessionRef = "ending-session")
            ),
        )

        val refusal = assertThrows<InformationRequestExchangeCompletionException> {
            InformationRequestExchangeCompletionService(
                requestRepository = requests,
                transitionHistory = history,
                clockStopper = mock(),
                bootstrapLinks = mock(),
                gate = mock(),
                clock = Clock.systemUTC(),
            )
                .prepareEnding(exchange, actor, cancelRemaining = true, cancelAuthorityCheckedAt = checkedAt)
        }

        assertEquals(InformationRequestErrorCatalog.REMAINING_REQUESTS_NOT_CANCELLABLE, refusal.reasonCode)
        assertEquals(setOf(covered.id, later.id), refusal.requestIds.toSet())
        verify(history, never()).record(any())
    }

    @Test
    fun `an Exchange whose owner has Information Requests turned off ends by cancelling every open request without asking`() {
        val requests = mock<InformationRequestRepository>()
        val history = mock<InformationRequestTransitionHistoryService>()
        val gate = mock<InformationRequestMutationGate>()
        val exchange = Exchange().apply { status = ExchangeStatus.ACCEPTED_STARTED }
        val gating = remaining(exchange, Instant.parse("2026-10-29T08:00:00Z")).apply { gatesExchangeClosure = true }
        val other = remaining(exchange, Instant.parse("2026-10-29T08:00:00Z"))
        val closed = remaining(exchange, Instant.parse("2026-10-29T08:00:00Z")).apply {
            state = InformationRequestState.CLOSED
        }
        whenever(requests.findForExchange(exchange.id)).thenReturn(listOf(gating, other, closed))
        listOf(gating, other, closed).forEach { whenever(requests.findRequestByIdForUpdate(it.id)).thenReturn(it) }
        whenever(gate.featureTurnedOff(exchange)).thenReturn(true)
        val access = RequestAccessContext(
            PrincipalRef.user(UUID.randomUUID()),
            AuthorizationContext(sessionRef = "ending-session")
        )
        val service = InformationRequestExchangeCompletionService(
            requestRepository = requests,
            transitionHistory = history,
            clockStopper = mock(),
            bootstrapLinks = mock(),
            gate = gate,
            clock = Clock.systemUTC(),
        )

        service.checkEnding(exchange, cancelRemaining = false, access = access)
        service.prepareEnding(
            exchange,
            InformationRequestAuditActor.of(access),
            cancelRemaining = false,
            access = access
        )

        assertEquals(InformationRequestState.CANCELLED, gating.state)
        assertEquals(InformationRequestState.CANCELLED, other.state)
        assertEquals(InformationRequestState.CLOSED, closed.state)
        verify(history, times(2)).record(any())
        verify(gate, never()).permitsRequest(any(), any(), any())
    }

    private fun remaining(exchange: Exchange, created: Instant) = InformationRequest().apply {
        exchangeId = exchange.id
        state = InformationRequestState.ISSUED
        gatesExchangeClosure = false
        createdAt = Timestamp.from(created)
    }
}
