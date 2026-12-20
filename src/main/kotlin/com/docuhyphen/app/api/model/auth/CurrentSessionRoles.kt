package com.docuhyphen.app.api.model.auth

import com.docuhyphen.app.api.model.entity.AppRoleName
import com.docuhyphen.app.api.model.entity.OrganizationRoleName
import com.docuhyphen.app.api.service.auth.authz.Capability
import java.util.*

data class CurrentSessionRoles(
    val appRoles: Set<AppRoleName>,
    val activeOrganizationId: UUID?,
    val organizationRoles: Set<OrganizationRoleName>,
    val capabilities: Set<Capability>,
)
