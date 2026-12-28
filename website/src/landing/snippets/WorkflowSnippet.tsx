import {tokens} from "@fluentui/react-components";
import {ArrowUndo16Regular, BranchFork16Regular, Checkmark16Regular, Dismiss16Regular} from "@fluentui/react-icons";
import type {SnippetProps} from "../../model/storySectionModels.ts";
import {useWorkflowSnippetStyles} from "./WorkflowSnippetStyles.tsx";

const OUTCOMES = [
    {id: "accept", label: "Accept", icon: Checkmark16Regular},
    {id: "return", label: "Return", icon: ArrowUndo16Regular},
    {id: "reject", label: "Reject", icon: Dismiss16Regular},
] as const;

export function WorkflowSnippet({id, demo}: SnippetProps)
{
    const styles = useWorkflowSnippetStyles();

    return (
        <div
            id={id}
            className={styles.flow}
        >
            <span
                id={`${id}-decision`}
                className={styles.decision}
            >
                <BranchFork16Regular id={`${id}-decision-icon`}/>
                {demo.workflowSteps[2].title}
            </span>
            <svg
                id={`${id}-paths`}
                className={styles.paths}
                viewBox="0 0 300 48"
                preserveAspectRatio="none"
            >
                <path
                    id={`${id}-paths-line`}
                    d="M150 0V48M150 0V8C150 24 50 20 50 40V48M150 8C150 24 250 20 250 40V48"
                    fill="none"
                    stroke={tokens.colorBrandStroke1}
                    strokeWidth={2}
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
            <div
                id={`${id}-outcomes`}
                className={styles.outcomes}
            >
                {OUTCOMES.map(({id: outcomeId, label, icon: OutcomeIcon}) => (
                    <span
                        id={`${id}-${outcomeId}`}
                        key={outcomeId}
                        className={styles.outcome}
                    >
                        <OutcomeIcon
                            id={`${id}-${outcomeId}-icon`}
                            className={styles[outcomeId]}
                        />
                        {label}
                    </span>
                ))}
            </div>
        </div>
    );
}
