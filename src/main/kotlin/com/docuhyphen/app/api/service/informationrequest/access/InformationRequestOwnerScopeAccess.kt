package com.docuhyphen.app.api.service.informationrequest.access

import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.model.entity.InformationRequestOwnerType
import com.docuhyphen.app.api.model.entity.RecordOwnerKind
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.model.informationrequest.access.InformationRequestOwnerRef
import com.docuhyphen.app.api.model.recordpreservation.RecordOwnerRef
import com.docuhyphen.app.api.model.subscription.SubscriptionContext
import com.docuhyphen.app.api.service.auth.authz.Action
import com.docuhyphen.app.api.service.auth.authz.AuthorizationContextFactory
import com.docuhyphen.app.api.service.recordpreservation.RecordOwnerScopeAccess
import io.quarkus.security.ForbiddenException
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class InformationRequestOwnerScopeAccess @Inject constructor(
    private val records: RecordOwnerScopeAccess,
    private val authorizationContextFactory: AuthorizationContextFactory,
    private val entitlementGuard: InformationRequestEntitlementGuard,
)
{
    fun currentOwner(): InformationRequestOwnerRef
    {
        val owner = records.currentOwner()
        return InformationRequestOwnerRef(
            if (owner.kind == RecordOwnerKind.ORGANIZATION) InformationRequestOwnerType.ORGANIZATION else InformationRequestOwnerType.USER,
            requireNotNull(owner.id),
        )
    }

    fun requireAccess(owner: InformationRequestOwnerRef, action: Action): RequestAccessContext
    {
        val principal = requireUser()
        if (!permits(principal, owner, action)) {
            throw ForbiddenException("Access denied to this owner's Information Request configuration")
        }
        entitlementGuard.requireFeatureTurnedOn(subscriptionContextOf(owner))
        return RequestAccessContext(principal, authorizationContextFactory.currentContext())
    }

    fun permits(principal: PrincipalRef, owner: InformationRequestOwnerRef, action: Action): Boolean =
        records.permits(principal, recordOwnerOf(owner), action)

    fun permits(
        principal: PrincipalRef,
        owner: InformationRequestOwnerRef,
        action: Action,
        context: AuthorizationContext,
    ): Boolean = records.permits(principal, recordOwnerOf(owner), action, context)

    fun requireUser(): PrincipalRef = records.requireUser()

    companion object
    {
        fun recordOwnerOf(owner: InformationRequestOwnerRef): RecordOwnerRef = when (owner.ownerType)
        {
            InformationRequestOwnerType.ORGANIZATION -> RecordOwnerRef.organization(owner.ownerId)
            InformationRequestOwnerType.USER -> RecordOwnerRef.user(owner.ownerId)
        }

        fun subscriptionContextOf(owner: InformationRequestOwnerRef): SubscriptionContext = when (owner.ownerType) {
            InformationRequestOwnerType.ORGANIZATION -> SubscriptionContext.forOrganization(owner.ownerId)
            InformationRequestOwnerType.USER -> SubscriptionContext.forUser(owner.ownerId)
        }
    }
}
