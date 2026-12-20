package com.docuhyphen.app.api.service.exchange

import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.service.organization.OrganizationExchangePolicyService
import com.docuhyphen.app.api.service.organization.OrganizationGroupService
import com.docuhyphen.app.api.service.user.AppUserService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class ExchangeAccessSharingPolicy @Inject constructor(
    private val organizationExchangePolicyService: OrganizationExchangePolicyService,
    private val organizationGroupService: OrganizationGroupService,
    private val appUserService: AppUserService,
)
{
    fun enforceSharingPolicy(
        senderOrganizationId: UUID?,
        actorId: UUID,
        kind: PrincipalKind,
        principalId: UUID,
    )
    {
        when (kind)
        {
            PrincipalKind.USER -> organizationExchangePolicyService.assertCanShareWithUser(
                senderOrganizationId,
                actorId,
                principalId.takeUnless { appUserService.getById(it)?.isTemporary == true },
            )

            PrincipalKind.PARTICIPANT -> organizationExchangePolicyService.assertCanShareWithUser(
                senderOrganizationId,
                actorId,
                null,
            )

            PrincipalKind.PRINCIPAL_GROUP ->
            {
                val group = organizationGroupService.getById(principalId.toString())
                    ?: throw IllegalArgumentException("Group not found")
                organizationExchangePolicyService.assertCanShareWithGroup(senderOrganizationId, actorId, group)
            }

            else -> throw IllegalArgumentException("Principal kind is not supported for Exchange access")
        }
    }
}
