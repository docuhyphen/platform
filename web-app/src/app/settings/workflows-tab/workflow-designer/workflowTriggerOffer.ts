import {WorkflowTriggerEventDto} from "../../../models/models.tsx";
import {WorkflowScope} from "./workflowDesignerDefaults.ts";

export const offersInformationRequestTriggers = (
    scope: WorkflowScope | undefined,
    informationRequestsEnabled: boolean,
): boolean => scope === "APP" || informationRequestsEnabled;

export const offeredTriggers = (
    triggers: WorkflowTriggerEventDto[],
    selectedEvent: string,
    offersRequestTriggers: boolean,
): WorkflowTriggerEventDto[] => offersRequestTriggers
    ? triggers
    : triggers.filter(trigger =>
        trigger.subjectResourceType !== "INFORMATION_REQUEST" || trigger.eventName === selectedEvent);
