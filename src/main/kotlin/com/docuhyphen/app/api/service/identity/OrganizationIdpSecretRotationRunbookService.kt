package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.interceptor.EnforceAdminAction
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationPreviewResult
import com.docuhyphen.app.api.model.identity.OrganizationIdpRotationStatusResult
import com.docuhyphen.app.api.service.auth.UserRoleService
import io.quarkus.security.UnauthorizedException
import jakarta.enterprise.context.RequestScoped
import jakarta.inject.Inject
import java.util.*

@RequestScoped
class OrganizationIdpSecretRotationRunbookService @Inject constructor(
    private val authTokenContext: AuthTokenContext,
    private val rotationStatusService: OrganizationIdpSecretRotationStatusService,
    private val userRoleService: UserRoleService,
)
{
    @EnforceAdminAction("ORG_IDP_SECRET_ROTATION_PREVIEW")
    fun previewRotationCandidates(organizationId: String): OrganizationIdpRotationPreviewResult
    {
        requireOrgAdminActor(organizationId)
        val orgId = runCatching { UUID.fromString(organizationId) }
            .getOrElse { throw IllegalArgumentException("Invalid organization ID format") }

        return rotationStatusService.previewRotationForOrganization(orgId)
    }

    fun getRotationStatus(organizationId: String): OrganizationIdpRotationStatusResult
    {
        requireOrgAdminActor(organizationId)

        val orgId = runCatching { UUID.fromString(organizationId) }
            .getOrElse { throw IllegalArgumentException("Invalid organization ID format") }

        return rotationStatusService.statusForOrganization(orgId)
    }

    private fun requireOrgAdminActor(organizationId: String): com.docuhyphen.app.api.model.entity.AppUser
    {
        val actor = authTokenContext.authToken.appUser
            ?: throw UnauthorizedException("User is not authenticated")

        val orgId = runCatching { UUID.fromString(organizationId) }
            .getOrElse { throw IllegalArgumentException("Invalid organization ID format") }

        if (!userRoleService.isOrgAdminIn(actor.id, orgId))
        {
            throw UnauthorizedException("User does not have permission to view secret rotation status")
        }

        return actor
    }
}



