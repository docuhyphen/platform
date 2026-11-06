package com.docuhyphen.app.api.service.informationrequest.capability

import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.model.informationrequest.capability.InformationRequestCapabilities
import com.docuhyphen.app.api.model.subscription.SubscriptionContext
import com.docuhyphen.app.api.repository.informationrequest.InformationRequestRepository
import com.docuhyphen.app.api.service.informationrequest.execution.InformationRequestExecutionStandingService
import com.docuhyphen.app.api.service.informationrequest.party.InformationRequestCallerPartyResolver
import com.docuhyphen.app.api.service.subscription.PlanFeature
import com.docuhyphen.app.api.service.subscription.SubscriptionAccessService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class InformationRequestCapabilityService @Inject constructor(
    private val standingService: InformationRequestExecutionStandingService,
    private val subscriptionAccessService: SubscriptionAccessService,
    private val callerParties: InformationRequestCallerPartyResolver,
    private val requestRepository: InformationRequestRepository,
)
{
    fun forCaller(access: RequestAccessContext): InformationRequestCapabilities
    {
        val person = SubscriptionContext.forUser(access.principal.id)
        val organization = access.authorization.activeOrgId?.let(SubscriptionContext::forOrganization)
        val personal = standingService.ownerStanding(person)
        val scope = organization?.let(standingService::ownerStanding) ?: personal
        val creation = standingService.creationStanding(organization ?: person)
        val organizationTurnedOff = organization != null && scope.featureTurnedOff
        return InformationRequestCapabilities(
            scope = scope,
            quotas = creation.quotas,
            newWorkUnavailableReason = creation.unavailableReason,
            typedAnswersAvailable = organization?.let(::organizationTypedAnswersAvailable) ?: true,
            personalTemplatesAvailable = !organizationTurnedOff &&
                    (personal.newWorkAvailable || (organization != null && scope.newWorkAvailable)),
            assignedWork = !organizationTurnedOff && holdsOpenWork(access),
        )
    }

    private fun holdsOpenWork(access: RequestAccessContext): Boolean =
        callerParties.activePartiesActedFor(access.principal).any { party ->
            requestRepository.findById(party.informationRequestId)
                ?.let { request -> !request.state.isTerminal && !standingService.ownerStanding(request).featureTurnedOff }
                ?: false
        }

    private fun organizationTypedAnswersAvailable(organization: SubscriptionContext): Boolean =
        !subscriptionAccessService.enforcementMode().refusesDeniedRequests ||
                subscriptionAccessService.isFeatureAvailable(organization, PlanFeature.BUSINESS_FIELDS_AND_SCHEMAS)
}
