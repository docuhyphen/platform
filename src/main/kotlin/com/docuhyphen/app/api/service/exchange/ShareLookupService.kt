package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.ResourceType
import com.docuhyphen.app.api.model.entity.Share
import com.docuhyphen.app.api.repository.exchange.ShareRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ShareLookupService @Inject constructor(
    private val shareRepository: ShareRepository,
) {
    fun findById(shareId: UUID): Share? = shareRepository.findById(shareId)

    fun findActiveForPrincipal(kind: PrincipalKind, principalId: UUID): List<Share> =
        shareRepository.findActiveForPrincipal(kind, principalId)

    fun findActiveForPrincipalOnResource(
        kind: PrincipalKind,
        principalId: UUID,
        resourceType: ResourceType,
        resourceId: UUID,
    ): List<Share> = shareRepository.findActiveForPrincipalOnResource(kind, principalId, resourceType, resourceId)

    fun findDirectForPrincipalOnResource(
        kind: PrincipalKind,
        principalId: UUID,
        resourceType: ResourceType,
        resourceId: UUID,
    ): List<Share> = shareRepository.findDirectForPrincipalOnResource(kind, principalId, resourceType, resourceId)
}
