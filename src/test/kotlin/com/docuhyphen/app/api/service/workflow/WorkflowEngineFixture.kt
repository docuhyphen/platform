package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.repository.workflow.*
import com.docuhyphen.app.api.service.exchange.ExchangeLookupService
import com.docuhyphen.app.api.service.notification.DomainEventPublisher
import com.docuhyphen.app.api.service.organization.PrincipalGroupLookupService
import com.docuhyphen.app.api.service.organization.PrincipalGroupMemberLookupService
import com.docuhyphen.app.api.service.user.AppUserLookupService
import jakarta.enterprise.inject.Instance
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class WorkflowEngineFixture(
    definitionRepository: WorkflowDefinitionRepository = mock(),
    instanceRepository: WorkflowInstanceRepository = mock(),
    stepRepository: WorkflowStepInstanceRepository = mock(),
    transitionRepository: WorkflowStepTransitionRepository = mock(),
    assigneeRepository: WorkflowStepAssigneeRepository = mock(),
    decisionRepository: WorkflowStepDecisionRepository = mock(),
    triggerEventRepository: WorkflowTriggerEventRepository = mock(),
    assigneeResolver: WorkflowAssigneeResolver = mock(),
    eventPublisher: DomainEventPublisher = mock(),
    applicabilityEvaluator: WorkflowApplicabilityEvaluator = mock(),
    subscriptionGuard: WorkflowSubscriptionGuard = mock(),
    conditionPredicateService: ConditionPredicateService = ConditionPredicateService(),
    principalGroupMemberLookupService: PrincipalGroupMemberLookupService = mock(),
    principalGroupLookupService: PrincipalGroupLookupService = mock(),
    exchangeLookupService: ExchangeLookupService = mock(),
    appUserLookupService: AppUserLookupService = mock(),
)
{
    private val events = WorkflowInstanceEventPublisher(definitionRepository, eventPublisher)
    private val transitions = WorkflowTransitionRecorder(transitionRepository)
    private val stepInstances = WorkflowStepInstanceFactory(assigneeRepository)
    private val counterpartyGate = WorkflowCounterpartyGate(instanceRepository, stepRepository)
    private val sweepScheduler = ImmediateCounterpartySweepScheduler()
    private val notifier = WorkflowStepNotifier(
        assigneeRepository = assigneeRepository,
        assigneeResolver = assigneeResolver,
        appUserLookupService = appUserLookupService,
        organizationLookupService = mock(),
        communicationResolver = mock(),
        markdownRenderer = mock(),
        emailTemplateRenderer = mock(),
        emailService = mock(),
        appNotificationService = mock(),
        appUrl = "https://app.docuhyphen.com",
        appName = "DocuHyphen",
    )
    private val stepActivator = WorkflowStepActivator(
        events = events,
        transitions = transitions,
        notifier = notifier,
        conditionPredicateService = conditionPredicateService,
        triggerEventRepository = triggerEventRepository,
        actionHandlers = WorkflowActionHandlerRegistry(noActionHandlers()).apply { buildActionHandlerRegistry() },
        counterpartyGate = counterpartyGate,
    )

    val progression = WorkflowInstanceProgression(
        stepRepository = stepRepository,
        assigneeResolver = assigneeResolver,
        stepInstances = stepInstances,
        transitions = transitions,
        events = events,
        stepActivator = stepActivator,
        counterpartySweepScheduler = sweepScheduler,
    )

    val counterpartyClearance = WorkflowCounterpartyClearance(
        instanceRepository = instanceRepository,
        stepRepository = stepRepository,
        counterpartyGate = counterpartyGate,
        progression = progression,
        events = events,
    )

    val engine: DefaultWorkflowEngineService = DefaultWorkflowEngineService(
        instanceStarter = WorkflowInstanceStarter(
            definitionRepository = definitionRepository,
            instanceRepository = instanceRepository,
            stepRepository = stepRepository,
            subscriptionGuard = subscriptionGuard,
            subjectDataEnricher = WorkflowSubjectDataEnricher(exchangeLookupService),
            applicabilityEvaluator = applicabilityEvaluator,
            assigneeResolver = assigneeResolver,
            stepInstances = stepInstances,
            transitions = transitions,
            progression = progression,
            events = events,
        ),
        decisionRecorder = WorkflowStepDecisionRecorder(
            instanceRepository = instanceRepository,
            stepRepository = stepRepository,
            assigneeRepository = assigneeRepository,
            decisionRepository = decisionRepository,
            inAppNotificationService = mock(),
            transitions = transitions,
            progression = progression,
            events = events,
        ),
        overdueStepEscalator = WorkflowOverdueStepEscalator(
            instanceRepository = instanceRepository,
            stepRepository = stepRepository,
            assigneeResolver = assigneeResolver,
            addonProcessor = WorkflowStepAddonProcessor(stepRepository, decisionRepository, notifier),
            stepInstances = stepInstances,
            transitions = transitions,
            progression = progression,
            events = events,
        ),
        instanceCanceller = WorkflowInstanceCanceller(instanceRepository, stepRepository),
        stepQueryService = WorkflowStepQueryService(
            stepRepository = stepRepository,
            decisionRepository = decisionRepository,
            instanceRepository = instanceRepository,
            principalGroupMemberLookupService = principalGroupMemberLookupService,
            principalGroupLookupService = principalGroupLookupService,
            exchangeLookupService = exchangeLookupService,
            appUserLookupService = appUserLookupService,
        ),
    )

    init
    {
        sweepScheduler.clearance = counterpartyClearance
    }

    private fun noActionHandlers(): Instance<WorkflowActionHandler> =
        mock<Instance<WorkflowActionHandler>>().also { handlers ->
            whenever(handlers.iterator()).thenAnswer { mutableListOf<WorkflowActionHandler>().iterator() }
        }

    private class ImmediateCounterpartySweepScheduler : WorkflowCounterpartySweepScheduler
    {
        lateinit var clearance: WorkflowCounterpartyClearance

        override fun scheduleCounterpartySweep(resourceType: String, resourceId: UUID) =
            clearance.unblockWaitingCounterpartySteps(resourceType, resourceId)
    }
}
