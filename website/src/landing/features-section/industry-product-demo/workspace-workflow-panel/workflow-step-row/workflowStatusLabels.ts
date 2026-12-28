import type {WorkflowDecision, WorkflowStepKind, WorkflowStepStatus} from "../../../../../model/workspaceDemoModels.ts";

export const COMPLETE_LABELS: Readonly<Record<Exclude<WorkflowStepKind, "decision">, string>> = {
    intake: "Verified",
    condition: "Matched",
    webhook: "Delivered (200 OK)",
};

export const DECISION_LABELS: Readonly<Record<WorkflowDecision, string>> = {
    approved: "Approved",
    rejected: "Rejected",
};

export const PROGRESS_LABELS: Readonly<Partial<Record<WorkflowStepStatus, string>>> = {
    pending: "Awaiting decision",
    queued: "Queued",
    running: "Triggering...",
};
