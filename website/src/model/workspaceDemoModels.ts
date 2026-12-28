import type {RefObject} from "react";

export type WorkspaceTab = "documents" | "details" | "information-requests" | "workflow" | "audit";

export type WorkspaceDemoMode = "interactive" | "compact";

export type WorkflowStepKind = "intake" | "condition" | "decision" | "webhook";

export type WorkflowDecision = "approved" | "rejected";

export type RequestReviewOutcome = "Satisfied" | "Satisfied with exception";

export type WorkflowStepStatus = "complete" | "pending" | "queued" | "running" | "delivered";

export type WorkspacePlayback = "auto" | "playing" | "paused";

export interface WorkspacePersona
{
    name: string;
    organization: string;
    organizationShortName: string;
}

export interface WorkspaceExchange
{
    code: string;
    title: string;
    summary: string;
    updated: string;
}

export interface WorkspaceDocument
{
    title: string;
}

export interface WorkspaceBusinessField
{
    label: string;
    value: string;
}

export interface WorkspaceInformationRequest
{
    label: string;
    respondent: string;
    outcome: RequestReviewOutcome;
}

export interface WorkspaceWorkflowStep
{
    kind: WorkflowStepKind;
    title: string;
    detail: string;
}

export interface WorkspaceAuditEntry
{
    time: string;
    title: string;
    detail: string;
}

export interface WorkspaceDemoData
{
    persona: WorkspacePersona;
    exchanges: readonly [WorkspaceExchange, WorkspaceExchange];
    documents: readonly [WorkspaceDocument, WorkspaceDocument];
    previewSrc: string;
    businessFields: readonly WorkspaceBusinessField[];
    informationRequests: readonly WorkspaceInformationRequest[];
    workflowSteps: readonly WorkspaceWorkflowStep[];
    auditEntries: readonly WorkspaceAuditEntry[];
}

export interface WorkspaceDemoBeat
{
    tab: WorkspaceTab;
    duration: number;
    pointerTargetId: string;
    secondDocumentUploaded: boolean;
    decisionStatus: WorkflowStepStatus;
    webhookStatus: WorkflowStepStatus;
}

export interface WorkspaceWalkthroughOptions
{
    isVisible: boolean;
    prefersReducedMotion: boolean;
}

export interface WorkspaceWalkthroughState
{
    beat: WorkspaceDemoBeat;
    decision: WorkflowDecision;
    pointerTargetId: string;
    isPlaying: boolean;
    selectTab: (tab: WorkspaceTab) => void;
    decide: (decision: WorkflowDecision) => void;
    togglePlayback: () => void;
    replay: () => void;
}

export interface IndustryProductDemoProps
{
    demo: WorkspaceDemoData;
    mode?: WorkspaceDemoMode;
}

export interface WorkspaceDetailProps
{
    demo: WorkspaceDemoData;
    walkthrough: WorkspaceWalkthroughState;
    isInteractive: boolean;
}

export interface WorkspacePersonaProps
{
    persona: WorkspacePersona;
}

export interface WorkspaceMobileBarProps extends WorkspacePersonaProps
{
    activeExchange: WorkspaceExchange;
    isInteractive: boolean;
}

export interface WorkspaceTabsProps
{
    activeTab: WorkspaceTab;
    onSelect: (tab: WorkspaceTab) => void;
}

export interface WorkspaceDocumentsPanelProps
{
    demo: WorkspaceDemoData;
    secondDocumentUploaded: boolean;
    isInteractive: boolean;
}

export interface WorkspaceDocumentCardsProps
{
    documents: readonly WorkspaceDocument[];
    uploadedCount: number;
    isInteractive: boolean;
}

export interface WorkspaceDocumentPreviewProps
{
    title: string;
    previewSrc: string;
}

export interface WorkspaceWorkflowPanelProps
{
    steps: readonly WorkspaceWorkflowStep[];
    beat: WorkspaceDemoBeat;
    decision: WorkflowDecision;
    onDecide: (decision: WorkflowDecision) => void;
}

export interface WorkflowStepRowProps
{
    step: WorkspaceWorkflowStep;
    status: WorkflowStepStatus;
    decision: WorkflowDecision;
    onDecide: (decision: WorkflowDecision) => void;
}

export interface DecisionActionsProps
{
    onDecide: (decision: WorkflowDecision) => void;
}

export interface WorkspacePanelHeadingProps
{
    id: string;
    title: string;
    summary: string;
}

export interface SceneControlBarProps
{
    walkthrough: WorkspaceWalkthroughState;
}

export interface DemoPointerOverlayProps
{
    containerRef: RefObject<HTMLElement | null>;
    targetId: string;
}
