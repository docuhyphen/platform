package com.docuhyphen.app.api.model.organization

import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationPreviewCandidate
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationPreviewResult
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationStatusItem
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationStatusResult
import com.docuhyphen.app.api.model.api.OrganizationIdpSecretRotationPreviewCandidate
import com.docuhyphen.app.api.model.api.OrganizationIdpSecretRotationPreviewResponse
import com.docuhyphen.app.api.model.api.OrganizationIdpSecretRotationStatusItemResponse
import com.docuhyphen.app.api.model.api.OrganizationIdpSecretRotationStatusResponse

object OrganizationIdpSecretRotationRunbookDtoMapper
{
    fun toStatusResponse(status: OrganizationIdpRotationStatusResult): OrganizationIdpSecretRotationStatusResponse
    {
        return OrganizationIdpSecretRotationStatusResponse(
            intervalDays = status.intervalDays,
            evaluated = status.evaluated,
            dueCount = status.dueCount,
            overlapActiveCount = status.overlapActiveCount,
            disabledCount = status.disabledCount,
            retirePhaseCount = status.retirePhaseCount,
            items = status.items.map(::toStatusItemResponse),
        )
    }

    fun toPreviewResponse(preview: OrganizationIdpRotationPreviewResult): OrganizationIdpSecretRotationPreviewResponse
    {
        return OrganizationIdpSecretRotationPreviewResponse(
            intervalDays = preview.intervalDays,
            evaluated = preview.evaluated,
            dueCount = preview.dueCount,
            candidates = preview.candidates.map(::toPreviewCandidate),
        )
    }

    private fun toStatusItemResponse(item: OrganizationIdpRotationStatusItem): OrganizationIdpSecretRotationStatusItemResponse
    {
        return OrganizationIdpSecretRotationStatusItemResponse(
            configId = item.configId.toString(),
            provider = item.provider,
            secretRef = item.secretRef,
            disabled = item.disabled,
            rotationPhase = item.rotationPhase,
            currentVersionId = item.currentVersionId,
            previousVersionId = item.previousVersionId,
            pendingVersionId = item.pendingVersionId,
            overlapUntilEpochMillis = item.overlapUntilEpochMillis,
            overlapActive = item.overlapActive,
            due = item.due,
            overdueByDays = item.overdueByDays,
        )
    }

    private fun toPreviewCandidate(candidate: OrganizationIdpRotationPreviewCandidate): OrganizationIdpSecretRotationPreviewCandidate
    {
        return OrganizationIdpSecretRotationPreviewCandidate(
            configId = candidate.configId.toString(),
            provider = candidate.provider,
            secretRef = candidate.secretRef,
            updatedDate = candidate.updatedDate.toString(),
            due = candidate.due,
            overdueByDays = candidate.overdueByDays,
        )
    }
}
