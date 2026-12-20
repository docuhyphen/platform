package com.docuhyphen.app.api.service.informationrequest.access

import com.docuhyphen.app.api.model.auth.authz.*
import com.docuhyphen.app.api.model.entity.*
import com.docuhyphen.app.api.repository.application.AppRoleAssignmentRepository
import com.docuhyphen.app.api.repository.exchange.ShareLinkRepository
import com.docuhyphen.app.api.repository.exchange.ShareRepository
import com.docuhyphen.app.api.repository.organization.OrganizationMembershipRepository
import com.docuhyphen.app.api.repository.organization.PrincipalGroupMemberRepository
import com.docuhyphen.app.api.repository.organization.PrincipalGroupRepository
import com.docuhyphen.app.api.service.application.AppRoleAssignmentLookupService
import com.docuhyphen.app.api.service.application.ApplicationService
import com.docuhyphen.app.api.service.auth.authz.*
import com.docuhyphen.app.api.service.exchange.ShareLinkService
import com.docuhyphen.app.api.service.exchange.ShareLookupService
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentGrantInheritancePolicy
import com.docuhyphen.app.api.service.organization.OrganizationMembershipLookupService
import com.docuhyphen.app.api.service.organization.PrincipalGroupLookupService
import com.docuhyphen.app.api.service.organization.PrincipalGroupMemberLookupService
import jakarta.enterprise.inject.Instance
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.eq
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class InformationRequestClosedRecordAuthorizationTest
{
    private val orgId = UUID.randomUUID()
    private val exchangeRef = ResourceRef.exchange(UUID.randomUUID())
    private val requestRef = ResourceRef.informationRequest(UUID.randomUUID())
    private val owner = PrincipalRef.user(UUID.randomUUID())
    private val reviewer = PrincipalRef.user(UUID.randomUUID())
    private val shares = listOf(
        share(owner, exchangeRef, ExchangeShareRoleName.OWNER.name),
        share(reviewer, requestRef, InformationRequestShareRoleKey.REVIEWER.name),
    )
    private val service = service()

    @Test
    fun `a closed request still takes the record and follow-up actions its lifecycle allows after closure`()
    {
        listOf(
            Action.INFORMATION_REQUEST_VIEW,
            Action.INFORMATION_REQUEST_PROMOTE_FACT,
            Action.INFORMATION_REQUEST_REVOKE_FACT,
            Action.INFORMATION_REQUEST_RECORD_DECISION,
            Action.INFORMATION_REQUEST_MANAGE_EXTERNAL_SOURCES,
            Action.INFORMATION_REQUEST_SUPERSEDE,
        ).forEach { action -> assertAllowed(owner, action) }
        assertAllowed(reviewer, Action.INFORMATION_REQUEST_DECIDE_EXTERNAL_VALUES)
        assertAllowed(reviewer, Action.INFORMATION_REQUEST_REQUEST_SUPPLEMENT)
    }

    @Test
    fun `every other write to a closed request stays refused as archived`()
    {
        listOf(
            Action.INFORMATION_REQUEST_CANCEL,
            Action.INFORMATION_REQUEST_MANAGE_PARTIES,
            Action.INFORMATION_REQUEST_MANAGE_CLOCKS,
            Action.INFORMATION_REQUEST_MANAGE_REVIEWS,
        ).forEach { action -> assertArchived(owner, action) }
        assertArchived(reviewer, Action.INFORMATION_REQUEST_REVIEW)
    }

    @Test
    fun `a closed request's review records stay readable by its reviewers and administrators alone`() {
        assertAllowed(reviewer, Action.INFORMATION_REQUEST_VIEW_REVIEWS)
        assertAllowed(owner, Action.INFORMATION_REQUEST_VIEW_OPERATIONS)
        assertEquals(
            Decision.REASON_NO_GRANT,
            (decide(owner, Action.INFORMATION_REQUEST_VIEW_REVIEWS) as Decision.Deny).reasonCode
        )
        assertEquals(
            Decision.REASON_NO_GRANT,
            (decide(reviewer, Action.INFORMATION_REQUEST_VIEW_OPERATIONS) as Decision.Deny).reasonCode
        )
    }

    @Test
    fun `the record actions still need the capability behind them`()
    {
        assertEquals(
            Decision.REASON_NO_GRANT,
            (decide(reviewer, Action.INFORMATION_REQUEST_MANAGE_EXTERNAL_SOURCES) as Decision.Deny).reasonCode
        )
        assertEquals(
            Decision.REASON_NO_GRANT,
            (decide(owner, Action.INFORMATION_REQUEST_DECIDE_EXTERNAL_VALUES) as Decision.Deny).reasonCode
        )
    }

    private fun assertAllowed(principal: PrincipalRef, action: Action)
    {
        val decision = decide(principal, action)
        assertTrue(decision.isAllowed) { "$action on a closed request was refused: $decision" }
    }

    private fun assertArchived(principal: PrincipalRef, action: Action)
    {
        val decision = decide(principal, action)
        assertEquals(
            Decision.REASON_EXCHANGE_ARCHIVED,
            (decision as? Decision.Deny)?.reasonCode
        ) { "$action: $decision" }
    }

    private fun decide(principal: PrincipalRef, action: Action): Decision =
        service.authorize(principal, action, requestRef, AuthorizationContext())

    private fun share(principal: PrincipalRef, resource: ResourceRef, role: String) = Share().apply {
        id = UUID.randomUUID()
        principalKind = principal.kind
        principalId = principal.id
        resourceType = resource.type
        resourceId = resource.id
        roleName = role
        source = ShareSource.DIRECT
        status = ShareStatus.ACTIVE
    }

    private fun service(): DefaultAuthorizationService
    {
        val contexts = contextRegistry()
        val policyRegistry = ParentGrantInheritancePolicyRegistry()
        val policies = mock<Instance<ParentGrantInheritancePolicy>>()
        whenever(policies.iterator()).thenReturn(
            mutableListOf<ParentGrantInheritancePolicy>(
                InformationRequestParentGrantInheritancePolicy()
            ).iterator()
        )
        ParentGrantInheritancePolicyRegistry::class.java.getDeclaredField("policies").apply { isAccessible = true }
            .set(policyRegistry, policies)
        policyRegistry.init()

        val shareRepository = mock<ShareRepository>()
        whenever(
            shareRepository.findActiveForPrincipalOnResource(
                any(),
                any(),
                any(),
                any()
            )
        ).thenAnswer { invocation ->
            val kind = invocation.arguments[0] as PrincipalKind
            val id = invocation.arguments[1] as UUID
            val type = invocation.arguments[2] as ResourceType
            val resourceId = invocation.arguments[3] as UUID
            shares.filter { it.principalKind == kind && it.principalId == id && it.resourceType == type && it.resourceId == resourceId }
        }
        shares.forEach { share -> whenever(shareRepository.findById(eq(share.id))).thenReturn(share) }

        return DefaultAuthorizationService(
            shareLookupService = ShareLookupService(shareRepository),
            shareLinkService = ShareLinkService(mock<ShareLinkRepository>()),
            appRoleAssignmentLookupService = AppRoleAssignmentLookupService(mock<AppRoleAssignmentRepository>().also {
                whenever(it.findActiveForUser(any())).thenReturn(
                    emptyList()
                )
            }),
            principalGroupMemberLookupService = PrincipalGroupMemberLookupService(mock<PrincipalGroupMemberRepository>().also {
                whenever(it.findGroupsForPrincipal(any(), any())).thenReturn(emptyList())
            }),
            organizationMembershipLookupService = OrganizationMembershipLookupService(mock<OrganizationMembershipRepository>().also {
                whenever(it.findActiveByUserAndOrg(any(), any())).thenReturn(null)
            }),
            principalGroupLookupService = PrincipalGroupLookupService(mock<PrincipalGroupRepository>()),
            applicationService = mock<ApplicationService>(),
            resourceContextRegistry = contexts,
            parentGrantInheritanceResolver = ParentGrantInheritanceResolver(policyRegistry, contexts),
            resourcePolicyEvaluatorRegistry = ResourcePolicyEvaluatorRegistry(),
        )
    }

    private fun contextRegistry(): ResourceAuthorizationContextRegistry
    {
        val requestProvider = mock<ResourceAuthorizationContextProvider>()
        whenever(requestProvider.supportedKind).thenReturn(ResourceKind.INFORMATION_REQUEST)
        whenever(requestProvider.actionsWhileArchived)
            .thenReturn(InformationRequestAuthorizationContextProvider(mock(), mock()).actionsWhileArchived)
        whenever(requestProvider.resolve(eq(requestRef.id))).thenReturn(
            ResourceAuthorizationContext(
                ownerContext = OwnerContext.Organization(orgId),
                isArchived = true,
                parentRef = exchangeRef
            ),
        )
        val exchangeProvider = mock<ResourceAuthorizationContextProvider>()
        whenever(exchangeProvider.supportedKind).thenReturn(ResourceKind.EXCHANGE)
        whenever(exchangeProvider.resolve(eq(exchangeRef.id))).thenReturn(
            ResourceAuthorizationContext(
                ownerContext = OwnerContext.Organization(
                    orgId
                )
            )
        )
        val instance = mock<Instance<ResourceAuthorizationContextProvider>>()
        whenever(instance.iterator()).thenReturn(mutableListOf(requestProvider, exchangeProvider).iterator())
        val registry = ResourceAuthorizationContextRegistry()
        ResourceAuthorizationContextRegistry::class.java.getDeclaredField("providers").apply { isAccessible = true }
            .set(registry, instance)
        registry.init()
        return registry
    }
}
