package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.PlatformOrganizationStatusDto
import com.docuhyphen.app.api.model.entity.Organization

object PlatformOrganizationStatusDtoMapper
{
    fun toDto(organization: Organization): PlatformOrganizationStatusDto =
        PlatformOrganizationStatusDto(
            organizationId = organization.id.toString(),
            active = organization.isActive,
            verificationComplete = organization.verificationComplete,
        )
}
