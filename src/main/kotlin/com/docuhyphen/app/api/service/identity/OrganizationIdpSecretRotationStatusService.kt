package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationPreviewCandidate
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationPreviewResult
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationStatusItem
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationStatusResult
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityProviderConfigRepository
import com.docuhyphen.app.api.service.config.AwsSecretsManagerService
import com.docuhyphen.app.api.service.config.ConfigurationService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.time.Instant
import java.time.temporal.ChronoUnit
import java.util.*

@ApplicationScoped
class OrganizationIdpSecretRotationStatusService @Inject constructor(
    private val organizationIdentityProviderConfigRepository: OrganizationIdentityProviderConfigRepository,
    private val awsSecretsManagerService: AwsSecretsManagerService,
    private val configurationService: ConfigurationService,
)
{
    fun previewRotationForOrganization(organizationId: UUID): OrganizationIdpRotationPreviewResult
    {
        val intervalDays = configurationService.getSecretsRotationIntervalDays().coerceAtLeast(1)
        val now = Instant.now()
        val dueThreshold = now.minus(intervalDays, ChronoUnit.DAYS)

        val candidates = organizationIdentityProviderConfigRepository.findByOrganizationId(organizationId)
            .filter { it.isActive }
            .mapNotNull { config ->
                val secretRef = config.clientSecretRef?.trim()?.takeIf { it.isNotBlank() } ?: return@mapNotNull null
                val updated = config.updatedDate.toInstant()
                val due = updated.isBefore(dueThreshold)
                val ageDays = ChronoUnit.DAYS.between(updated, now).coerceAtLeast(0)
                val overdueByDays = (ageDays - intervalDays).coerceAtLeast(0)

                OrganizationIdpRotationPreviewCandidate(
                    configId = config.id,
                    provider = config.provider,
                    secretRef = secretRef,
                    updatedDate = updated,
                    due = due,
                    overdueByDays = overdueByDays,
                )
            }

        return OrganizationIdpRotationPreviewResult(
            intervalDays = intervalDays,
            evaluated = candidates.size,
            dueCount = candidates.count { it.due },
            candidates = candidates,
        )
    }

    fun statusForOrganization(organizationId: UUID): OrganizationIdpRotationStatusResult
    {
        val intervalDays = configurationService.getSecretsRotationIntervalDays().coerceAtLeast(1)
        val now = Instant.now()
        val dueThreshold = now.minus(intervalDays, ChronoUnit.DAYS)

        val items = organizationIdentityProviderConfigRepository.findByOrganizationId(organizationId)
            .filter { it.isActive }
            .mapNotNull { config ->
                val secretRef = config.clientSecretRef?.trim()?.takeIf { it.isNotBlank() } ?: return@mapNotNull null
                val updated = config.updatedDate.toInstant()
                val due = updated.isBefore(dueThreshold)
                val ageDays = ChronoUnit.DAYS.between(updated, now).coerceAtLeast(0)
                val overdueByDays = (ageDays - intervalDays).coerceAtLeast(0)

                val lifecycle = awsSecretsManagerService.getSecretLifecycleStatus(
                    secretId = secretRef,
                    region = configurationService.getOrgIdpSecretsRegion(),
                )
                val overlapActive = lifecycle.overlapUntilEpochMillis?.let { it > now.toEpochMilli() } ?: false

                OrganizationIdpRotationStatusItem(
                    configId = config.id,
                    provider = config.provider,
                    secretRef = secretRef,
                    disabled = lifecycle.disabled,
                    rotationPhase = lifecycle.rotationPhase,
                    currentVersionId = lifecycle.currentVersionId,
                    previousVersionId = lifecycle.previousVersionId,
                    pendingVersionId = lifecycle.pendingVersionId,
                    overlapUntilEpochMillis = lifecycle.overlapUntilEpochMillis,
                    overlapActive = overlapActive,
                    due = due,
                    overdueByDays = overdueByDays,
                )
            }

        return OrganizationIdpRotationStatusResult(
            intervalDays = intervalDays,
            evaluated = items.size,
            dueCount = items.count { it.due },
            overlapActiveCount = items.count { it.overlapActive },
            disabledCount = items.count { it.disabled },
            retirePhaseCount = items.count { it.rotationPhase.equals("RETIRE", ignoreCase = true) },
            items = items,
        )
    }
}
