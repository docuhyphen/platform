import type {WorkspaceDemoBeat, WorkspaceTab} from "../../../model/workspaceDemoModels.ts";

export const WORKSPACE_BEATS: readonly WorkspaceDemoBeat[] = [
    {
        tab: "documents",
        duration: 1600,
        pointerTargetId: "workspace-document-2",
        secondDocumentUploaded: false,
        decisionStatus: "pending",
        webhookStatus: "queued",
    },
    {
        tab: "documents",
        duration: 2000,
        pointerTargetId: "workspace-document-2",
        secondDocumentUploaded: true,
        decisionStatus: "pending",
        webhookStatus: "queued",
    },
    {
        tab: "details",
        duration: 2200,
        pointerTargetId: "workspace-tab-details",
        secondDocumentUploaded: true,
        decisionStatus: "pending",
        webhookStatus: "queued",
    },
    {
        tab: "information-requests",
        duration: 2200,
        pointerTargetId: "workspace-tab-information-requests",
        secondDocumentUploaded: true,
        decisionStatus: "pending",
        webhookStatus: "queued",
    },
    {
        tab: "workflow",
        duration: 1800,
        pointerTargetId: "workspace-decision-approved",
        secondDocumentUploaded: true,
        decisionStatus: "pending",
        webhookStatus: "queued",
    },
    {
        tab: "workflow",
        duration: 1400,
        pointerTargetId: "workspace-workflow-decision-status",
        secondDocumentUploaded: true,
        decisionStatus: "complete",
        webhookStatus: "queued",
    },
    {
        tab: "workflow",
        duration: 1500,
        pointerTargetId: "workspace-workflow-webhook-status",
        secondDocumentUploaded: true,
        decisionStatus: "complete",
        webhookStatus: "running",
    },
    {
        tab: "workflow",
        duration: 1900,
        pointerTargetId: "workspace-workflow-webhook-status",
        secondDocumentUploaded: true,
        decisionStatus: "complete",
        webhookStatus: "delivered",
    },
    {
        tab: "audit",
        duration: 3400,
        pointerTargetId: "workspace-tab-audit",
        secondDocumentUploaded: true,
        decisionStatus: "complete",
        webhookStatus: "delivered",
    },
];

export const PENDING_DECISION_BEAT_INDEX = 4;

export const DECIDED_BEAT_INDEX = 5;

export const BEAT_INDEX_BY_TAB: Readonly<Record<WorkspaceTab, number>> = {
    documents: 1,
    details: 2,
    "information-requests": 3,
    workflow: 4,
    audit: 8,
};
