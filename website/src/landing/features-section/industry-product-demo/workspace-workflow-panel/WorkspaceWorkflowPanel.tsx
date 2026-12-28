import type {WorkflowStepKind, WorkflowStepStatus, WorkspaceWorkflowPanelProps} from "../../../../model/workspaceDemoModels.ts";
import {WorkspacePanelHeading} from "../workspace-panel-heading/WorkspacePanelHeading.tsx";
import {WorkflowStepRow} from "./workflow-step-row/WorkflowStepRow.tsx";
import {useWorkspaceWorkflowPanelStyles} from "./WorkspaceWorkflowPanelStyles.tsx";

const FINISHED_STATUSES: readonly WorkflowStepStatus[] = ["complete", "delivered"];

export function WorkspaceWorkflowPanel({steps, beat, decision, onDecide}: WorkspaceWorkflowPanelProps)
{
    const styles = useWorkspaceWorkflowPanelStyles();
    const statusByKind: Record<WorkflowStepKind, WorkflowStepStatus> = {
        intake: "complete",
        condition: "complete",
        decision: beat.decisionStatus,
        webhook: beat.webhookStatus,
    };
    const completeCount = steps.filter((step) => FINISHED_STATUSES.includes(statusByKind[step.kind])).length;

    return (
        <div id="workspace-workflow">
            <WorkspacePanelHeading
                id="workspace-workflow-heading"
                title="Workflow steps"
                summary={`${completeCount} of ${steps.length} complete`}
            />
            <ol
                id="workspace-workflow-steps"
                className={styles.steps}
            >
                {steps.map((step) => (
                    <WorkflowStepRow
                        key={step.kind}
                        step={step}
                        status={statusByKind[step.kind]}
                        decision={decision}
                        onDecide={onDecide}
                    />
                ))}
            </ol>
        </div>
    );
}
