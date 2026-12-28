import {mergeClasses, Spinner, Text} from "@fluentui/react-components";
import {CheckmarkCircle20Filled, Circle20Regular, DismissCircle20Filled} from "@fluentui/react-icons";
import type {WorkflowStepRowProps} from "../../../../../model/workspaceDemoModels.ts";
import {DecisionActions} from "./decision-actions/DecisionActions.tsx";
import {COMPLETE_LABELS, DECISION_LABELS, PROGRESS_LABELS} from "./workflowStatusLabels.ts";
import {useWorkflowStepRowStyles} from "./WorkflowStepRowStyles.tsx";

export function WorkflowStepRow({step, status, decision, onDecide}: WorkflowStepRowProps)
{
    const styles = useWorkflowStepRowStyles();
    const id = `workspace-workflow-${step.kind}`;
    const progressLabel = PROGRESS_LABELS[status];
    const isFinished = progressLabel === undefined;
    const isRejected = isFinished && step.kind === "decision" && decision === "rejected";
    const completeLabel = step.kind === "decision" ? DECISION_LABELS[decision] : COMPLETE_LABELS[step.kind];
    const FinishedIcon = isRejected ? DismissCircle20Filled : CheckmarkCircle20Filled;
    const StatusIcon = isFinished ? FinishedIcon : Circle20Regular;
    const toneClass = mergeClasses(isFinished && styles.finished, isRejected && styles.rejected);

    return (
        <li
            id={id}
            className={styles.row}
        >
            {status === "running"
                ? (
                    <Spinner
                        id={`${id}-spinner`}
                        size="tiny"
                    />
                )
                : (
                    <StatusIcon
                        id={`${id}-icon`}
                        className={mergeClasses(styles.icon, toneClass)}
                        aria-hidden="true"
                    />
                )}
            <div
                id={`${id}-copy`}
                className={styles.copy}
            >
                <Text
                    id={`${id}-title`}
                    weight="semibold"
                >
                    {step.title}
                </Text>
                <Text
                    id={`${id}-detail`}
                    className={styles.detail}
                >
                    {step.detail}
                </Text>
                <Text
                    id={`${id}-status`}
                    className={mergeClasses(styles.status, toneClass)}
                >
                    {progressLabel ?? completeLabel}
                </Text>
                {status === "pending" && <DecisionActions onDecide={onDecide}/>}
            </div>
        </li>
    );
}
