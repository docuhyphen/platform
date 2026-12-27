package com.docuhyphen.app.api.service.subscription

import com.docuhyphen.app.api.interceptor.EnforceAdminAction
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.subscription.FeatureEntitlementDecision
import com.docuhyphen.app.api.model.subscription.SubscriptionContext
import com.docuhyphen.app.api.model.subscription.UserFeatureEntitlementResult
import com.docuhyphen.app.api.model.api.PlatformUserFeatureEntitlementsUpdateRequest
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.service.auth.AuthAuditService
import jakarta.enterprise.context.RequestScoped
import jakarta.inject.Inject
import jakarta.transaction.Transactional

@RequestScoped
class PlatformUserFeatureEntitlementService @Inject constructor(
    private val adminGuard: PlatformSubscriptionAdminGuard,
    private val accountGuard: PlatformSubscriptionAccountGuard,
    private val authAuditService: AuthAuditService,
    private val featureEntitlementAdminService: SubscriptionFeatureEntitlementAdminService,
)
{
    companion object
    {
        private const val TARGET_TYPE = "APP_USER"
    }

    fun get(appUserId: String, requestId: String?): UserFeatureEntitlementResult
    {
        val actor = requirePlatformAdmin("PLATFORM_USER_FEATURE_ENTITLEMENTS_VIEW")
        val account = requireIndividualAccount(appUserId)
        val entitlements = featureEntitlementAdminService.findDecisions(
            SubscriptionContext.forUser(account.id),
        )
        authAuditService.emit(
            action = "PLATFORM_USER_FEATURE_ENTITLEMENTS_VIEW",
            outcome = "SUCCESS",
            actorId = actor.id,
            requestId = requestId,
            reason = "Platform administrator viewed individual account feature entitlements",
            targetType = TARGET_TYPE,
            targetId = account.id.toString(),
        )
        return UserFeatureEntitlementResult(account, entitlements)
    }

    @EnforceAdminAction("PLATFORM_USER_FEATURE_ENTITLEMENTS_UPDATE")
    @Transactional
    fun replace(
        appUserId: String,
        request: PlatformUserFeatureEntitlementsUpdateRequest,
        adminApprovalContext: AdminApprovalContext,
    ): UserFeatureEntitlementResult
    {
        val actor = requirePlatformAdmin("PLATFORM_USER_FEATURE_ENTITLEMENTS_UPDATE")
        val account = requireIndividualAccount(appUserId)

        val replacement = featureEntitlementAdminService.replaceDecisionsAsAppAdmin(
            owner = SubscriptionContext.forUser(account.id),
            requested = request.entitlements.map {
                FeatureEntitlementDecision(it.featureCode, it.enabled)
            },
            actorId = actor.id,
            changeReason = request.changeReason,
            requestId = adminApprovalContext.requestId,
            auditAction = "PLATFORM_USER_FEATURE_ENTITLEMENTS_UPDATE",
            auditTargetType = TARGET_TYPE,
            defaultReason = "Platform administrator replaced individual account feature entitlements",
        )
        return UserFeatureEntitlementResult(account, replacement.entitlements)
    }

    private fun requirePlatformAdmin(attemptedAction: String): AppUser =
        adminGuard.requireAppAdmin(
            action = attemptedAction,
            targetType = TARGET_TYPE,
            deniedMessage = "User does not have permission to administer individual account feature entitlements",
        )

    private fun requireIndividualAccount(value: String): AppUser =
        accountGuard.requireRegisteredIndividualAccount(
            appUserId = value,
            ineligibleMessage = "Only registered individual accounts can hold feature entitlements",
        )
}
