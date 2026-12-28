import type {WorkspaceTab} from "../../../../model/workspaceDemoModels.ts";

export const WORKSPACE_TABS: readonly {id: WorkspaceTab; label: string}[] = [
    {id: "documents", label: "Documents"},
    {id: "details", label: "Details"},
    {id: "information-requests", label: "Information Requests"},
    {id: "workflow", label: "Workflow"},
    {id: "audit", label: "Audit"},
];

export function isWorkspaceTab(value: unknown): value is WorkspaceTab
{
    return WORKSPACE_TABS.some((tab) => tab.id === value);
}
