package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.Exchange
import com.docuhyphen.app.api.model.entity.ExchangeShareRoleName
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.repository.exchange.ShareRepository
import com.docuhyphen.app.api.service.contactdetails.UserContactService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeAcceptanceContactRecorder @Inject constructor(
    private val shareRepository: ShareRepository,
    private val shareService: ShareService,
    private val appUserService: AppUserService,
    private val userContactService: UserContactService,
)
{
    fun recordForActiveShares(updatedSession: Exchange, sessionUUID: UUID)
    {
        val initiator = updatedSession.initiator
        if (initiator != null)
        {
            shareRepository.findActiveByResource(ResourceType.EXCHANGE, sessionUUID)
                .filter {
                    it.principalKind == PrincipalKind.USER &&
                            it.principalId != initiator.id &&
                            it.roleName != ExchangeShareRoleName.OWNER.name &&
                            it.roleName != ExchangeShareRoleName.PARTICIPANT.name
                }
                .map { it.principalId }
                .distinct()
                .forEach { recipientId ->
                    appUserService.getById(recipientId)?.let { recipient ->
                        userContactService.recordMutualOnAccept(initiator, recipient, sessionUUID)
                    }
                }
        }
    }

    fun recordForRecipients(refreshedSession: Exchange, sessionUUID: UUID)
    {
        val initiator = refreshedSession.initiator
        if (initiator != null)
        {
            shareService.recipientUserIds(sessionUUID).forEach { recipientId ->
                appUserService.getById(recipientId)?.let { recipient ->
                    userContactService.recordMutualOnAccept(initiator, recipient, sessionUUID)
                }
            }
        }
    }
}
