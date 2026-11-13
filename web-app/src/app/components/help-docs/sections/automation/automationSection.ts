import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {workflowOverviewArticle} from "./workflowOverviewArticle";
import {triggerEventsArticle} from "./triggerEventsArticle";
import {requestTriggerEventsArticle} from "./requestTriggerEventsArticle";
import {buildingAWorkflowArticle} from "./buildingAWorkflowArticle";
import {managingWorkflowsArticle} from "./managingWorkflowsArticle";
import {stepTypesArticle} from "./stepTypesArticle";
import {assigneesArticle} from "./assigneesArticle";
import {deadlinesAndEscalationsArticle} from "./deadlinesAndEscalationsArticle";
import {workflowApplicabilityArticle} from "./workflowApplicabilityArticle";
import {workflowDiagramsArticle} from "./workflowDiagramsArticle";
import {workflowActivityArticle} from "./workflowActivityArticle";
import {recipientWorkflowsArticle} from "./recipientWorkflowsArticle";
import {workflowTemplatesArticle} from "./workflowTemplatesArticle";
import {communicationsOverviewArticle} from "./communicationsOverviewArticle";
import {managingCommunicationsArticle} from "./managingCommunicationsArticle";
import {communicationsInWorkflowsArticle} from "./communicationsInWorkflowsArticle";

export const automationSection: HelpSectionDefinition = {
    id: "automation",
    title: "Automation",
    articles: [
        workflowOverviewArticle,
        triggerEventsArticle,
        requestTriggerEventsArticle,
        buildingAWorkflowArticle,
        managingWorkflowsArticle,
        stepTypesArticle,
        assigneesArticle,
        deadlinesAndEscalationsArticle,
        workflowApplicabilityArticle,
        workflowDiagramsArticle,
        workflowActivityArticle,
        recipientWorkflowsArticle,
        workflowTemplatesArticle,
        communicationsOverviewArticle,
        managingCommunicationsArticle,
        communicationsInWorkflowsArticle,
    ],
};
