package com.docuhyphen.app.api.service.application

import com.docuhyphen.app.api.model.entity.AppRoleAssignment
import com.docuhyphen.app.api.repository.application.AppRoleAssignmentRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class AppRoleAssignmentLookupService @Inject constructor(
    private val appRoleAssignmentRepository: AppRoleAssignmentRepository,
) {
    fun findAll(): List<AppRoleAssignment> = appRoleAssignmentRepository.findAll()

    fun findActiveForUser(appUserId: UUID): List<AppRoleAssignment> =
        appRoleAssignmentRepository.findActiveForUser(appUserId)

    fun findActiveAppAdmins(): List<AppRoleAssignment> = appRoleAssignmentRepository.findActiveAppAdmins()

    fun findFirstActiveAppAdmin(): AppRoleAssignment? = appRoleAssignmentRepository.findFirstActiveAppAdmin()
}
