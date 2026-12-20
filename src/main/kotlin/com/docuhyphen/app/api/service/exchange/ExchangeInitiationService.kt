package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.repository.exchange.ExchangeRepository
import com.docuhyphen.app.api.resource.model.ExchangeInitiationDto
import com.docuhyphen.app.api.resource.model.ExternalEmailRecipientSelectionRequest
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.persistence.EntityManager
import jakarta.persistence.PersistenceContext
import jakarta.transaction.Transactional
import org.slf4j.LoggerFactory
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class ExchangeInitiationService @Inject constructor(
    private val exchangeRepository: ExchangeRepository,
    private val authTokenContext: AuthTokenContext,
    private val blueprintInformationRequestStarter: ExchangeBlueprintInformationRequestStarter,
    private val admission: ExchangeInitiationAdmission,
    private val validator: ExchangeInitiationValidator,
    private val recipientResolver: ExchangeInitiationRecipientResolver,
    private val textResolver: ExchangeInitiationTextResolver,
    private val fieldsApplier: ExchangeInitiationFieldsApplier,
    private val libraryDocumentCopier: ExchangeLibraryDocumentCopier,
    private val workflowRouter: ExchangeInitiationWorkflowRouter,
    private val shareGranter: ExchangeInitiationShareGranter,
    private val initiationNotifier: ExchangeInitiationNotifier,
    private val activationNotifier: ExchangeActivationNotifier,
)
{
    @PersistenceContext
    private lateinit var entityManager: EntityManager

    companion object
    {
        private val logger = LoggerFactory.getLogger(ExchangeInitiationService::class.java)
    }

    @Transactional
    fun initiateExchange(sessionInitiationDto: ExchangeInitiationDto): Exchange
    {
        val initiator = authTokenContext.authToken.appUser!!
        val primarySelectionRequest = admission.admit(initiator, sessionInitiationDto)

        val activeOrganizationId = authTokenContext.activeOrganizationId
        val blueprintInformationRequest = blueprintInformationRequestStarter.prepare(
            blueprintDefinitionId = sessionInitiationDto.blueprintDefinitionId,
            initiatorId = initiator.id,
            activeOrganizationId = activeOrganizationId,
        )
        validateExchangeFields(
            initiator,
            sessionInitiationDto,
            documentsOptional = blueprintInformationRequest != null,
        )
        val (resolvedPrimary, resolvedParticipants) = recipientResolver.resolve(
            sessionInitiationDto,
            primarySelectionRequest,
            initiator,
            activeOrganizationId,
        )
        val recipientGroupId = resolvedPrimary.group?.id
        val recipientGroup = resolvedPrimary.group
        val resolvedRecipient = resolvedPrimary.appUser

        entityManager.detach(initiator)
        resolvedRecipient?.let { entityManager.detach(it) }

        val appUserRecipient = resolvedRecipient?.let { entityManager.merge(it) }

        val orgId0 = authTokenContext.activeOrganizationId
        val (resolvedName, resolvedDescription, resolvedShareMessage, resolvedDocTitles) =
            textResolver.resolve(sessionInitiationDto, initiator, orgId0)

        val exchange = Exchange().apply {
            this.initiator = entityManager.merge(initiator)
            this.name = (resolvedName ?: sessionInitiationDto.name)!!.trim()
            this.initialShareMessage = resolvedShareMessage?.trim()
            this.description = resolvedDescription?.trim()
            this.status = ExchangeStatus.INITIATED
            this.createdDate = Timestamp.from(Instant.now())
            this.lastActivity = Timestamp.from(Instant.now())
            this.requireRecipientSignIn = sessionInitiationDto.requestRecipientSignIn == true ||
                    resolvedPrimary.selectionType == ExchangeRecipientSelectionType.TRUSTED_GROUP ||
                    resolvedPrimary.selectionType == ExchangeRecipientSelectionType.TRUSTED_PERSON
            if (orgId0 != null)
            {
                this.ownerOrganizationId = orgId0
            }
            else
            {
                this.ownerUserId = initiator.id
            }
        }

        val libraryFilesToCopy: MutableList<Pair<Document, UUID>> = mutableListOf()

        sessionInitiationDto.exchangeDocuments?.forEachIndexed { index, doc ->
            val document = Document().apply {
                this.title = resolvedDocTitles[index] ?: doc.title
                this.createdDate = Timestamp.from(Instant.now())
                this.updateDate = Timestamp.from(Instant.now())
                this.uploadDate = null
                this.isDeleted = false
                this.type = null
                this.restrictedType = doc.restrictedType
                this.restrictType = doc.restrictType
                this.required = doc.required
            }
            exchange.documents.add(document)
            doc.libraryDocumentId?.let { libId -> libraryFilesToCopy.add(document to libId) }
        }

        val savedExchange = exchangeRepository.save(exchange)

        shareGranter.grantInitiatorOwnerShare(savedExchange, initiator)

        applyCreationTimeFields(savedExchange.id, sessionInitiationDto)

        blueprintInformationRequest?.let {
            val exchangePrincipals =
                (listOf(resolvedPrimary) + resolvedParticipants.map { participant -> participant.selection })
                    .mapNotNull { selection ->
                        (selection.group?.id ?: selection.appUser?.id)?.let { id ->
                            PrincipalRef(
                                selection.principalKind,
                                id
                            )
                        }
                    }
                    .toSet()
            blueprintInformationRequestStarter.start(it, savedExchange.id, initiator.id, exchangePrincipals)
        }

        libraryDocumentCopier.copyLibraryFiles(savedExchange, libraryFilesToCopy)

        val (draftApprovalPending, requireAcceptance, recipientNeedsApproval) = workflowRouter.route(
            savedExchange,
            initiator,
            resolvedPrimary,
            recipientGroupId,
            appUserRecipient,
        )

        shareGranter.grantRecipientAccess(
            savedExchange = savedExchange,
            sessionInitiationDto = sessionInitiationDto,
            resolvedPrimary = resolvedPrimary,
            resolvedParticipants = resolvedParticipants,
            appUserRecipient = appUserRecipient,
            recipientGroupId = recipientGroupId,
            initiator = initiator,
            activeOrganizationId = activeOrganizationId,
            requireAcceptance = requireAcceptance,
            recipientNeedsApproval = recipientNeedsApproval,
        )

        val externalEmailSelection = primarySelectionRequest as? ExternalEmailRecipientSelectionRequest

        initiationNotifier.scheduleNotificationsAfterCommit(
            exchange = savedExchange,
            initiator = initiator,
            primarySelectionType = resolvedPrimary.selectionType,
            recipientType = resolvedPrimary.recipientType,
            recipientAppUser = appUserRecipient,
            recipientGroupId = recipientGroupId,
            participants = resolvedParticipants,
            externalEmailSelection = externalEmailSelection,
            draftApprovalPending = draftApprovalPending,
            recipientNeedsApproval = recipientNeedsApproval,
        )

        logger.info("Sharing Exchange Initiated ID: ${exchange.id}")
        return savedExchange
    }

    internal fun applyCreationTimeFields(exchangeId: UUID, dto: ExchangeInitiationDto) =
        fieldsApplier.applyCreationTimeFields(exchangeId, dto)

    fun validateExchangeFields(
        initiator: AppUser,
        sessionInitiationDto: ExchangeInitiationDto,
        documentsOptional: Boolean,
    ) = validator.validateExchangeFields(initiator, sessionInitiationDto, documentsOptional)

    fun notifyRecipientOnActivation(exchangeId: UUID) = activationNotifier.notifyRecipientOnActivation(exchangeId)
}
