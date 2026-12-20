package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.exception.NoAuthOtpException
import com.docuhyphen.app.api.model.NoAuthExchangeDtoMapper
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.auth.authz.ShareConstraints
import com.docuhyphen.app.api.model.dto.NoAuthExchangeBasicDto
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.exchange.ExchangeLifecycleActor
import com.docuhyphen.app.api.model.informationrequest.InformationRequestAuditActor
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import com.docuhyphen.app.api.service.workflow.Decision
import com.docuhyphen.app.api.service.workflow.WorkflowEngineService
import com.docuhyphen.app.api.service.workflow.WorkflowInstanceLookupService
import com.docuhyphen.app.api.service.workflow.WorkflowStepInstanceLookupService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class NoAuthExchangeDecisionService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val noAuthExchangeAccessTokenService: NoAuthExchangeAccessTokenService,
    private val noAuthExchangeAccessWindowService: NoAuthExchangeAccessWindowService,
    private val recipientOtpService: ExchangeRecipientOtpService,
    private val exchangeRecipientService: ExchangeRecipientService,
    private val shareService: ShareService,
    private val workflowInstanceLookupService: WorkflowInstanceLookupService,
    private val workflowStepInstanceLookupService: WorkflowStepInstanceLookupService,
    private val workflowEngineService: WorkflowEngineService,
    private val requestParentLifecycle: InformationRequestParentLifecycleService,
    private val lifecycleAudit: ExchangeLifecycleAudit,
    private val statusChangeNotifier: ExchangeStatusChangeNotifier,
    private val acceptanceContacts: ExchangeAcceptanceContactRecorder,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(NoAuthExchangeDecisionService::class.java)
    }

    fun updateNoAuthExchange(
        exchangeId: String,
        sessionStatus: ExchangeStatus?,
        otp: String?,
        rejectReason: String?,
        noAuthAccessToken: String?,
    ): NoAuthExchangeBasicDto
    {
        val sessionUUID = UUID.fromString(exchangeId)

        noAuthExchangeAccessTokenService.requireValid(
            exchangeRepository.findById(sessionUUID) ?: throw ExchangeNotFoundException("Exchange not found"),
            noAuthAccessToken,
        )
        val session = exchangeRepository.findByIdForUpdate(sessionUUID)
            ?: throw ExchangeNotFoundException("Exchange not found")
        noAuthExchangeAccessTokenService.requireValid(session, noAuthAccessToken)

        if (session.requireRecipientSignIn)
        {
            logger.error("Attempted to access an Exchange that requires recipient sign-in")
            throw ForbiddenException("Exchange not found")
        }

        val requestedStatus = sessionStatus
            ?: throw NoAuthOtpException(
                message = "Exchange status is required",
                reasonCode = "INVALID_STATUS_TRANSITION",
            )

        if (requestedStatus == session.status)
        {
            return noAuthExchangeView(session, sessionUUID)
        }

        if (session.status != ExchangeStatus.ACCEPTED_STARTED && session.status != ExchangeStatus.INITIATED)
        {
            logger.error("Attempted to update an Exchange with an invalid status")
            throw NoAuthOtpException(
                message = "Exchange is not in a state that can be updated",
                reasonCode = "INVALID_STATUS_TRANSITION",
            )
        }

        if (
            session.status == ExchangeStatus.ENDED ||
            session.status == ExchangeStatus.REJECTED ||
            session.status == ExchangeStatus.RESCINDED
        )
        {
            logger.error("Attempted to update an Exchange that has ended or rejected: $sessionStatus")
            throw NoAuthOtpException(
                message = "Exchange has already ended",
                reasonCode = "INVALID_STATUS_TRANSITION",
            )
        }

        val isValidTransition = when (session.status)
        {
            ExchangeStatus.INITIATED ->
                requestedStatus == ExchangeStatus.ACCEPTED_STARTED || requestedStatus == ExchangeStatus.REJECTED

            ExchangeStatus.ACCEPTED_STARTED ->
                requestedStatus == ExchangeStatus.REJECTED

            else -> false
        }

        if (!isValidTransition)
        {
            throw NoAuthOtpException(
                message = "Exchange cannot transition from ${session.status} to $requestedStatus",
                reasonCode = "INVALID_STATUS_TRANSITION",
            )
        }

        recipientOtpService.verifyRecipientOtp(session, otp)
        exchangeRecipientService.recordExternalEmailPrimaryDecision(
            exchange = session,
            accepted = requestedStatus == ExchangeStatus.ACCEPTED_STARTED,
        )
        val previousStatus = session.status
        val decidingRecipientId = shareService.primaryRecipientUserId(sessionUUID)
        val decisionActor = ExchangeLifecycleActor.accessLinkRecipient(decidingRecipientId)
        val recipientActor = InformationRequestAuditActor.beforeSession(
            decidingRecipientId?.let(PrincipalRef::user) ?: PrincipalRef(PrincipalKind.SERVICE_ACCOUNT, UUID(0, 0)),
        )

        if (requestedStatus == ExchangeStatus.ACCEPTED_STARTED || requestedStatus == ExchangeStatus.REJECTED)
        {
            val runningAcceptance = workflowInstanceLookupService
                .findActiveForSubjectAndTrigger(sessionUUID, "exchange.acceptance_pending")
            if (runningAcceptance != null)
            {
                val recipientUserId = shareService.primaryRecipientUserId(sessionUUID)
                val currentStep = workflowStepInstanceLookupService
                    .findCurrent(runningAcceptance.id, runningAcceptance.currentStepIndex)
                if (recipientUserId != null && currentStep != null)
                {
                    val decision =
                        if (requestedStatus == ExchangeStatus.ACCEPTED_STARTED) Decision.APPROVE else Decision.REJECT
                    workflowEngineService.recordDecision(
                        stepInstanceId = currentStep.id,
                        decider = PrincipalRef(PrincipalKind.USER, recipientUserId),
                        decision = decision,
                        reason = rejectReason,
                    )
                    exchangeRepository.updateStatus(sessionUUID, requestedStatus)
                    requestParentLifecycle.apply(
                        sessionUUID,
                        requestedStatus,
                        false,
                        recipientActor,
                        previousStatus,
                    )
                    if (requestedStatus == ExchangeStatus.REJECTED)
                    {
                        exchangeRepository.updateEndDate(sessionUUID, Timestamp.from(Instant.now()))
                        shareService.revokeAllForResource(
                            ResourceType.EXCHANGE,
                            sessionUUID,
                            resourceLabel = session.name
                        )
                    }
                    if (requestedStatus == ExchangeStatus.ACCEPTED_STARTED)
                    {
                        noAuthExchangeAccessWindowService.markVerified(session)
                    }
                    if (requestedStatus == ExchangeStatus.REJECTED && rejectReason != null)
                    {
                        exchangeRepository.updateRejectionReason(sessionUUID, rejectReason)
                    }
                    exchangeRepository.updateLastActivity(sessionUUID, Timestamp.from(Instant.now()))
                    lifecycleAudit.recordTransition(
                        sessionUUID,
                        session.name,
                        previousStatus,
                        requestedStatus,
                        decisionActor,
                    )
                    val refreshedSession = exchangeRepository.findById(sessionUUID)!!
                    statusChangeNotifier.sendStatusChangeEmails(refreshedSession, requestedStatus, rejectReason)
                    statusChangeNotifier.broadcastStatusChange(refreshedSession, requestedStatus)
                    logger.info(
                        "No-auth Exchange {}: routed {} through acceptance workflow",
                        sessionUUID, requestedStatus,
                    )
                    return noAuthExchangeView(refreshedSession, sessionUUID)
                }
            }
        }

        if (requestedStatus == ExchangeStatus.ACCEPTED_STARTED)
        {
            noAuthExchangeAccessWindowService.markVerified(session)
        }

        sessionStatus.let {
            exchangeRepository.updateStatus(sessionUUID, it)
            requestParentLifecycle.apply(
                sessionUUID,
                it,
                false,
                recipientActor,
                previousStatus,
            )

            if (it == ExchangeStatus.REJECTED)
            {
                rejectReason?.let {
                    exchangeRepository.updateRejectionReason(sessionUUID, it)
                }

                exchangeRepository.updateEndDate(sessionUUID, Timestamp.from(Instant.now()))
            }
            lifecycleAudit.recordTransition(sessionUUID, session.name, previousStatus, it, decisionActor)
        }

        exchangeRepository.updateLastActivity(sessionUUID, Timestamp.from(Instant.now()))

        val refreshedSession = exchangeRepository.findById(sessionUUID)!!

        sessionStatus.let {
            statusChangeNotifier.sendStatusChangeEmails(refreshedSession, it, rejectReason)
            statusChangeNotifier.broadcastStatusChange(refreshedSession, it)
        }

        if (sessionStatus == ExchangeStatus.ACCEPTED_STARTED)
        {
            acceptanceContacts.recordForRecipients(refreshedSession, sessionUUID)
        }

        logger.info("Exchange ${session.name} updated")

        return noAuthExchangeView(refreshedSession, sessionUUID)
    }

    fun verifyNoAuthAccessCode(
        exchangeId: String,
        otp: String?,
        noAuthAccessToken: String?,
    ): NoAuthExchangeBasicDto
    {
        val sessionUUID = UUID.fromString(exchangeId)
        val session = exchangeRepository.findByIdForUpdate(sessionUUID)
            ?: throw ExchangeNotFoundException("Exchange not found")
        noAuthExchangeAccessTokenService.requireValid(session, noAuthAccessToken)

        if (session.requireRecipientSignIn)
        {
            throw ForbiddenException("Exchange not found")
        }

        if (
            session.status == ExchangeStatus.ENDED ||
            session.status == ExchangeStatus.REJECTED ||
            session.status == ExchangeStatus.RESCINDED
        )
        {
            throw IllegalArgumentException("Exchange has already ended")
        }

        recipientOtpService.verifyRecipientOtp(session, otp)
        noAuthExchangeAccessWindowService.markVerified(session)
        exchangeRepository.updateLastActivity(sessionUUID, Timestamp.from(Instant.now()))

        val refreshed = exchangeRepository.findById(sessionUUID)
            ?: throw ExchangeNotFoundException("Exchange not found")
        return noAuthExchangeView(refreshed, sessionUUID)
    }

    private fun noAuthExchangeView(exchange: Exchange, exchangeId: UUID): NoAuthExchangeBasicDto
    {
        val constraintsJson = shareService.recipientConstraintsJson(exchangeId)
        val constraints = ShareConstraints.parse(constraintsJson)
        val downloadAllowed = constraints?.canDownload != false &&
                (constraintsJson?.contains("\"allow_document_download\":true") == true ||
                        constraints?.canDownload == true)
        val accessVerificationRequired = exchange.status == ExchangeStatus.ACCEPTED_STARTED &&
                !noAuthExchangeAccessWindowService.isActive(exchange)
        return NoAuthExchangeDtoMapper.toDto(exchange, downloadAllowed, accessVerificationRequired)
            ?: throw ExchangeNotFoundException("Exchange not found")
    }
}
