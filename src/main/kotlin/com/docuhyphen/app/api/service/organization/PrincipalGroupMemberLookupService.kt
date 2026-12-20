package com.docuhyphen.app.api.service.organization

import com.docuhyphen.app.api.model.entity.PrincipalGroupMember
import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.repository.organization.PrincipalGroupMemberRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class PrincipalGroupMemberLookupService @Inject constructor(
    private val memberRepository: PrincipalGroupMemberRepository,
) {
    fun findActiveMembers(groupId: UUID): List<PrincipalGroupMember> = memberRepository.findActiveMembers(groupId)

    fun findGroupsForPrincipal(kind: PrincipalKind, principalId: UUID): List<PrincipalGroupMember> =
        memberRepository.findGroupsForPrincipal(kind, principalId)

    fun findMembership(groupId: UUID, kind: PrincipalKind, principalId: UUID): PrincipalGroupMember? =
        memberRepository.findMembership(groupId, kind, principalId)
}
