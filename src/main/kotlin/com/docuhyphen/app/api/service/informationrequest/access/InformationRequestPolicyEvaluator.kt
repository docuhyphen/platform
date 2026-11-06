package com.docuhyphen.app.api.service.informationrequest.access

import com.docuhyphen.app.api.model.auth.authz.ResourcePolicyOutcome
import com.docuhyphen.app.api.model.auth.authz.ResourcePolicyRequest
import com.docuhyphen.app.api.model.informationrequest.access.InformationRequestParentPolicyFacts
import com.docuhyphen.app.api.service.auth.authz.ResourceKind
import com.docuhyphen.app.api.service.auth.authz.ResourcePolicyEvaluator
import com.docuhyphen.app.api.service.informationrequest.parent.InformationRequestParentPolicy
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class InformationRequestPolicyEvaluator @Inject constructor(
    private val entitlementGuard: InformationRequestEntitlementGuard,
) : ResourcePolicyEvaluator
{
    override val supportedKind = ResourceKind.INFORMATION_REQUEST

    override fun evaluate(request: ResourcePolicyRequest): ResourcePolicyOutcome {
        val facts = request.resourceContext.policyFacts as? InformationRequestParentPolicyFacts
            ?: return ResourcePolicyOutcome.FactsUnavailable("Parent Exchange state is unavailable")
        val decision = InformationRequestParentPolicy.evaluate(request, facts.parent)
        if (decision !is ResourcePolicyOutcome.Permit) return decision
        return entitlementGuard.featureRefusalFor(request.resourceContext.ownerContext) ?: decision
    }
}
