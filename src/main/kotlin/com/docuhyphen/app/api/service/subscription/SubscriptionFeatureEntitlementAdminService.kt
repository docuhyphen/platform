package com.docuhyphen.app.api.service.subscription

import com.docuhyphen.app.api.model.entity.SubscriptionFeatureEntitlement
import com.docuhyphen.app.api.model.subscription.FeatureEntitlementDecision
import com.docuhyphen.app.api.model.subscription.FeatureEntitlementReplacement
import com.docuhyphen.app.api.model.subscription.SubscriptionContext
import com.docuhyphen.app.api.repository.subscription.SubscriptionFeatureEntitlementRepository
import com.docuhyphen.app.api.service.auth.AuthAuditService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.sql.Timestamp
import java.time.Instant
import java.util.*

@ApplicationScoped
class SubscriptionFeatureEntitlementAdminService @Inject constructor(
    private val subscriptionFeatureEntitlementRepository: SubscriptionFeatureEntitlementRepository,
    private val authAuditService: AuthAuditService,
)
{
    companion object
    {
        const val MAX_DECISIONS_PER_OWNER: Int = 100

        private const val MAX_CHANGE_REASON_LENGTH = 1024
        private val FEATURE_CODE_PATTERN = Regex("[A-Z][A-Z0-9_]{0,63}")
    }

    fun findDecisions(owner: SubscriptionContext): List<SubscriptionFeatureEntitlement> =
        when (owner.ownerType)
        {
            SubscriptionOwnerType.ORGANIZATION ->
                subscriptionFeatureEntitlementRepository.findByOrganizationId(owner.ownerId)

            SubscriptionOwnerType.USER ->
                subscriptionFeatureEntitlementRepository.findByAppUserId(owner.ownerId)
        }

    fun findOrganizationDecisions(
        organizationIds: Collection<UUID>,
    ): List<SubscriptionFeatureEntitlement> =
        subscriptionFeatureEntitlementRepository.findByOrganizationIds(organizationIds)

    private fun replaceDecisions(
        owner: SubscriptionContext,
        requested: List<FeatureEntitlementDecision>,
        actorId: UUID,
    ): FeatureEntitlementReplacement
    {
        val normalized = normalize(requested)
        val existing = findDecisions(owner)
        val existingByCode = existing.associateBy { it.featureCode }
        val beforeSnapshot = snapshot(existing)
        val now = Timestamp.from(Instant.now())

        existing.filter { it.featureCode !in normalized }
            .forEach(subscriptionFeatureEntitlementRepository::delete)

        normalized.forEach { (featureCode, enabled) ->
            val stored = existingByCode[featureCode]
            val decision = stored ?: newDecision(owner, featureCode, now)
            decision.isEnabled = enabled
            decision.updatedByAppUserId = actorId
            decision.updatedDate = now
            if (stored == null)
            {
                subscriptionFeatureEntitlementRepository.save(decision)
            }
            else
            {
                subscriptionFeatureEntitlementRepository.update(decision)
            }
        }

        val updated = findDecisions(owner)
        return FeatureEntitlementReplacement(
            beforeSnapshot = beforeSnapshot,
            afterSnapshot = snapshot(updated),
            entitlements = updated,
        )
    }

    fun replaceDecisionsAsAppAdmin(
        owner: SubscriptionContext,
        requested: List<FeatureEntitlementDecision>,
        actorId: UUID,
        changeReason: String?,
        requestId: String?,
        auditAction: String,
        auditTargetType: String,
        defaultReason: String,
    ): FeatureEntitlementReplacement
    {
        require(changeReason == null || changeReason.length <= MAX_CHANGE_REASON_LENGTH) {
            "Change reason must be at most $MAX_CHANGE_REASON_LENGTH characters"
        }

        val replacement = replaceDecisions(owner, requested, actorId)

        authAuditService.emitRequired(
            action = auditAction,
            outcome = "SUCCESS",
            actorId = actorId,
            actorRole = "APP_ADMIN",
            requestId = requestId,
            reason = changeReason?.trim()?.takeIf { it.isNotBlank() } ?: defaultReason,
            beforeSnapshot = replacement.beforeSnapshot,
            afterSnapshot = replacement.afterSnapshot,
            targetType = auditTargetType,
            targetId = owner.ownerId.toString(),
            structuredDetails = mapOf(
                "before_state" to replacement.beforeSnapshot,
                "after_state" to replacement.afterSnapshot,
            ),
        )
        return replacement
    }

    private fun newDecision(
        owner: SubscriptionContext,
        featureCode: String,
        now: Timestamp,
    ): SubscriptionFeatureEntitlement = SubscriptionFeatureEntitlement().apply {
        this.ownerType = owner.ownerType.name
        when (owner.ownerType)
        {
            SubscriptionOwnerType.ORGANIZATION -> this.organizationId = owner.ownerId
            SubscriptionOwnerType.USER -> this.appUserId = owner.ownerId
        }
        this.featureCode = featureCode
        this.createdDate = now
    }

    private fun normalize(requested: List<FeatureEntitlementDecision>): Map<String, Boolean>
    {
        require(requested.size <= MAX_DECISIONS_PER_OWNER) {
            "At most $MAX_DECISIONS_PER_OWNER feature entitlements may be configured"
        }
        val codes = requested.map { it.featureCode.trim().uppercase() }
        require(codes.distinct().size == codes.size) { "Feature entitlement codes must be unique" }
        require(codes.all { it.matches(FEATURE_CODE_PATTERN) }) {
            "Feature entitlement codes must contain only uppercase letters, numbers, and underscores"
        }
        return codes.zip(requested.map { it.enabled }).toMap()
    }

    private fun snapshot(entitlements: List<SubscriptionFeatureEntitlement>): String =
        entitlements.sortedBy { it.featureCode }
            .joinToString(",") { "${it.featureCode}=${it.isEnabled}" }
}
