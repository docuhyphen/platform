import {WorkflowStepType} from "../../../models/models.tsx";

export const STEP_TYPE_LABELS: Record<WorkflowStepType, string> = {
    APPROVAL: "Approval",
    NOTIFICATION: "Notification",
    CONDITION: "Condition",
    ACTION: "Action",
    WAIT_FOR_COUNTERPARTY_CLEARANCE: "Wait for counterparty clearance",
};

export const BUILT_IN_ACTION_KEYS = ["exchange.auto-accept", "exchange.send-reminder", "exchange.revoke-access"];

const BUILT_IN_ACTION_LABELS: Record<string, string> = {
    "exchange.auto-accept": "Auto-accept the Exchange",
    "exchange.send-reminder": "Send a reminder",
    "exchange.revoke-access": "Revoke access",
};

export const formatActionName = (actionKey: string): string => BUILT_IN_ACTION_LABELS[actionKey] ?? actionKey;
