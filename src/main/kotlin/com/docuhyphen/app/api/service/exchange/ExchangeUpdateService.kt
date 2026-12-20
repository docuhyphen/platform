package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.exception.ExchangeNotFoundException
import com.docuhyphen.app.api.exception.WorkflowConflictException
import com.docuhyphen.app.api.model.DetailedEntityToDtoTransformer
import com.docuhyphen.app.api.model.auth.authz.ResourceRef
import com.docuhyphen.app.api.model.dto.ExchangeDetailedDto
import com.docuhyphen.app.api.model.dto.NoAuthExchangeBasicDto
import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeStatus
import com.docuhyphen.app.api.model.informationrequest.InformationRequestAuditActor
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.resource.model.UpdateExchangeRequest
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.auth.authz.AuthorizationService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentLifecycleService
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import com.docuhyphen.app.api.model.auth.authz.Decision as AuthDecision

@ApplicationScoped
class ExchangeUpdateService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val authorizationService: AuthorizationService,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val noAuthExchangeAccessWindowService: NoAuthExchangeAccessWindowService,
    private val requestParentLifecycle: InformationRequestParentLifecycleService,
    private val statusChanges: ExchangeStatusChangeService,
    private val recipientConstraints: ExchangeRecipientConstraintsUpdater,
    private val statusChangeNotifier: ExchangeStatusChangeNotifier,
    private val acceptanceContacts: ExchangeAcceptanceContactRecorder,
    private val rescindService: ExchangeRescindService,
    private val deletionService: ExchangeDeletionService,
    private val noAuthDecisionService: NoAuthExchangeDecisionService,
    private val recipientOtpService: ExchangeRecipientOtpService,
)
{
    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeUpdateService::class.java)
        private const val MIN_NO_AUTH_ACCESS_VALIDITY_DAYS: Int = 1
        private const val MAX_NO_AUTH_ACCESS_VALIDITY_DAYS: Int = 30
    }

    @Transactional(dontRollbackOn = [WorkflowConflictException::class])
    fun updateExchange(
        exchangeId: String,
        request: UpdateExchangeRequest?
    ): ExchangeDetailedDto
    {
        if (request?.status == ExchangeStatus.ACCEPTED_STARTED || request?.status == ExchangeStatus.REJECTED)
        {
            throw IllegalArgumentException("Use the Exchange acceptance decision resource")
        }
        if (request?.status == ExchangeStatus.INITIATED) {
            throw IllegalArgumentException("An Exchange cannot be returned to INITIATED")
        }
        if (request?.rejectionReason != null) {
            throw IllegalArgumentException("A rejection reason is given with the acceptance decision")
        }
        val updatedExchange = updateExchangeInternal(exchangeId, request)
        return DetailedEntityToDtoTransformer.toDto(updatedExchange)
            ?: throw IllegalStateException("Updated Exchange could not be mapped")
    }

    @Transactional(dontRollbackOn = [WorkflowConflictException::class])
    fun decideAcceptance(
        exchangeId: String,
        accepted: Boolean,
        reason: String?,
    )
    {
        updateExchangeInternal(
            exchangeId,
            UpdateExchangeRequest(
                status = if (accepted) ExchangeStatus.ACCEPTED_STARTED else ExchangeStatus.REJECTED,
                rejectionReason = reason,
            ),
            recipientDecision = true,
        )
    }

    private fun updateExchangeInternal(
        exchangeId: String,
        request: UpdateExchangeRequest?,
        recipientDecision: Boolean = false,
    ): Exchange
    {
        val sessionUUID = UUID.fromString(exchangeId)

        val principal = authorizationContextFactory.currentPrincipal()
            ?: throw ExchangeNotFoundException("Exchange not found")
        val authCtx = authorizationContextFactory.currentContext()
        val initialAction = if (recipientDecision) Action.EXCHANGE_ACCEPT else Action.EXCHANGE_VIEW
        if (authorizationService.authorize(principal, initialAction, ResourceRef.exchange(sessionUUID), authCtx)
                    is AuthDecision.Deny
        )
        {
            if (recipientDecision)
            {
                throw ForbiddenException("Only the primary recipient may decide this Exchange")
            }
            throw ExchangeNotFoundException("Exchange not found")
        }

        val hasOwnerMutation = request?.name != null || request?.description != null ||
                request?.requireRecipientSignIn != null || request?.noAuthAccessValidityDays != null ||
                request?.allowDocumentAddition != null || request?.allowDocumentDeletion != null ||
                request?.allowDocumentDownload != null || request?.allowDocumentUpdate != null ||
                request?.allowDocumentUpload != null || request?.allowedDownloadFormats != null ||
                request?.status == ExchangeStatus.ENDED
        if (hasOwnerMutation)
        {
            if (authorizationService.authorize(
                    principal,
                    Action.EXCHANGE_EDIT,
                    ResourceRef.exchange(sessionUUID),
                    authCtx
                )
                        is AuthDecision.Deny
            )
            {
                throw ForbiddenException("Not authorized to edit this Exchange")
            }
        }

        val existingExchange = exchangeRepository.findByIdForUpdate(sessionUUID)
            ?: throw ExchangeNotFoundException("Exchange not found")

        request?.name?.let {
            exchangeRepository.updateSessionName(sessionUUID, it)
        }

        request?.description?.let {
            exchangeRepository.updateDescription(sessionUUID, it)
        }

        if (request?.status != null)
        {
            statusChanges
                .applyStatusChange(sessionUUID, request, recipientDecision, principal, authCtx, existingExchange)
                ?.let { return it }
        }

        request?.rejectionReason?.let {
            exchangeRepository.updateRejectionReason(sessionUUID, it)
        }

        request?.requireRecipientSignIn?.let {
            exchangeRepository.updateRequireRecipientSignIn(sessionUUID, it)
        }

        recipientConstraints.applyRequestedConstraints(sessionUUID, request)

        request?.noAuthAccessValidityDays?.let {
            if (it !in MIN_NO_AUTH_ACCESS_VALIDITY_DAYS..MAX_NO_AUTH_ACCESS_VALIDITY_DAYS)
            {
                throw IllegalArgumentException("No-auth access validity must be between $MIN_NO_AUTH_ACCESS_VALIDITY_DAYS and $MAX_NO_AUTH_ACCESS_VALIDITY_DAYS days")
            }
            exchangeRepository.updateNoAuthAccessValidityDays(sessionUUID, it)
        }

        exchangeRepository.refresh(existingExchange)

        if (request?.requireRecipientSignIn == true)
        {
            noAuthExchangeAccessWindowService.clearVerification(existingExchange)
            requestParentLifecycle.enforceRecipientSignIn(
                sessionUUID,
                InformationRequestAuditActor.of(RequestAccessContext(principal, authCtx)),
            )
        }

        exchangeRepository.updateLastActivity(sessionUUID, Timestamp.from(Instant.now()))

        val updatedSession = exchangeRepository.findById(sessionUUID)!!

        request?.status?.let {
            statusChangeNotifier.sendStatusChangeEmails(updatedSession, it, request.rejectionReason)
        }

        request?.status?.let { newStatus ->
            statusChangeNotifier.broadcastStatusChange(updatedSession, newStatus)
        }

        if (request?.status == ExchangeStatus.ACCEPTED_STARTED)
        {
            acceptanceContacts.recordForActiveShares(updatedSession, sessionUUID)
        }

        logger.info("Exchange ${updatedSession.name} completed")
        return updatedSession
    }

    @Transactional
    fun rescindExchange(exchangeId: String): Exchange = rescindService.rescindExchange(exchangeId)

    @Transactional
    fun deleteExchange(exchangeId: String?) = deletionService.deleteExchange(exchangeId)

    @Transactional
    fun updateNoAuthExchange(
        exchangeId: String,
        sessionStatus: ExchangeStatus?,
        otp: String?,
        rejectReason: String?,
        noAuthAccessToken: String?,
    ): NoAuthExchangeBasicDto =
        noAuthDecisionService.updateNoAuthExchange(exchangeId, sessionStatus, otp, rejectReason, noAuthAccessToken)

    @Transactional
    fun verifyNoAuthAccessCode(
        exchangeId: String,
        otp: String?,
        noAuthAccessToken: String?,
    ): NoAuthExchangeBasicDto = noAuthDecisionService.verifyNoAuthAccessCode(exchangeId, otp, noAuthAccessToken)

    @Transactional
    fun issueRecipientOtp(exchangeId: String, noAuthAccessToken: String? = null): Exchange =
        recipientOtpService.issueRecipientOtp(exchangeId, noAuthAccessToken)
}
