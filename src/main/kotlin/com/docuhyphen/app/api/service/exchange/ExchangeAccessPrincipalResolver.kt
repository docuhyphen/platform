package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.extension.normalizeEmailOrNull
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.model.exchange.ExchangeRecipientBinding
import com.docuhyphen.app.api.model.exchange.ExternalParticipantOwner
import com.docuhyphen.app.api.service.organization.OrganizationGroupService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeAccessPrincipalResolver @Inject constructor(
    private val appUserService: AppUserService,
    private val externalParticipants: ExternalParticipantService,
    private val organizationGroupService: OrganizationGroupService,
)
{
    fun parsePrincipalKind(value: String): PrincipalKind =
        runCatching {
            when (value.trim().uppercase())
            {
                "GROUP" -> PrincipalKind.PRINCIPAL_GROUP
                else -> PrincipalKind.valueOf(value.trim().uppercase())
            }
        }
            .getOrElse { throw IllegalArgumentException("Invalid principal kind: $value") }
            .also {
                if (it !in setOf(PrincipalKind.USER, PrincipalKind.PARTICIPANT, PrincipalKind.PRINCIPAL_GROUP))
                {
                    throw IllegalArgumentException("Principal kind is not supported for Exchange access")
                }
            }

    private fun parseUuid(value: String, field: String): UUID =
        runCatching { UUID.fromString(value.trim()) }
            .getOrElse { throw IllegalArgumentException("Invalid $field") }

    fun resolvePrincipal(exchange: Exchange, kind: PrincipalKind, value: String): Pair<PrincipalKind, UUID>
    {
        val trimmed = value.trim()
        if (kind == PrincipalKind.USER)
        {
            runCatching { UUID.fromString(trimmed) }.getOrNull()?.let { userId ->
                if (appUserService.getById(userId) == null) throw IllegalArgumentException("User not found")
                return kind to userId
            }
            val normalizedEmail = trimmed.normalizeEmailOrNull()
                ?: throw IllegalArgumentException("Invalid principalId")
            appUserService.getAppUserByEmail(normalizedEmail)?.let { return kind to it.id }
            val temporaryUser = appUserService.create(
                AppUser().apply {
                    email = normalizedEmail
                    isActive = false
                    isTemporary = true
                },
            )
            return kind to temporaryUser.id
        }
        val principalId = parseUuid(trimmed, "principalId")
        when (kind)
        {
            PrincipalKind.PARTICIPANT -> if (participantHeldBy(exchange, principalId) == null)
            {
                throw IllegalArgumentException("Participant not found")
            }

            PrincipalKind.PRINCIPAL_GROUP -> if (organizationGroupService.getById(principalId.toString()) == null)
            {
                throw IllegalArgumentException("Group not found")
            }

            else -> Unit
        }
        return kind to principalId
    }

    fun participantHeldBy(exchange: Exchange, participantId: UUID): ExternalParticipant? =
        (exchange.ownerOrganizationId?.let(ExternalParticipantOwner::Organization)
            ?: exchange.ownerUserId?.let(ExternalParticipantOwner::Personal))
            ?.let { owner -> externalParticipants.findOwned(participantId, owner) }

    internal fun recipientBinding(
        exchange: Exchange,
        principalKind: PrincipalKind,
        principalId: UUID,
    ): ExchangeRecipientBinding =
        when (principalKind)
        {
            PrincipalKind.USER -> ExchangeRecipientBinding(
                selectionType = if (appUserService.getById(principalId)?.isTemporary == true)
                    ExchangeRecipientSelectionType.EXTERNAL_EMAIL
                else
                    ExchangeRecipientSelectionType.REGISTERED_USER,
                targetOrganizationId = null,
            )

            PrincipalKind.PARTICIPANT -> ExchangeRecipientBinding(
                selectionType = ExchangeRecipientSelectionType.EXTERNAL_EMAIL,
                targetOrganizationId = null,
            )

            PrincipalKind.PRINCIPAL_GROUP ->
            {
                val group = organizationGroupService.getById(principalId.toString())
                    ?: throw IllegalArgumentException("Group not found")
                val selectionType = when (group.scope)
                {
                    PrincipalGroupScope.PERSONAL -> ExchangeRecipientSelectionType.PERSONAL_GROUP
                    PrincipalGroupScope.ORG -> if (group.ownerOrganizationId == exchange.ownerOrganizationId)
                        ExchangeRecipientSelectionType.INTERNAL_GROUP
                    else
                        ExchangeRecipientSelectionType.TRUSTED_GROUP

                    PrincipalGroupScope.SHARED_PROJECT ->
                        throw IllegalArgumentException("Shared project groups cannot be used as Exchange recipients")
                }
                ExchangeRecipientBinding(
                    selectionType = selectionType,
                    targetOrganizationId = group.ownerOrganizationId,
                )
            }

            else -> throw IllegalArgumentException("Principal kind is not supported for Exchange access")
        }
}
