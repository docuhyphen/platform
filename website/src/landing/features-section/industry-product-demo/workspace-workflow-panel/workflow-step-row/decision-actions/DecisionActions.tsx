import {Button} from "@fluentui/react-components";
import type {DecisionActionsProps} from "../../../../../../model/workspaceDemoModels.ts";
import {useDecisionActionsStyles} from "./DecisionActionsStyles.tsx";

export function DecisionActions({onDecide}: DecisionActionsProps)
{
    const styles = useDecisionActionsStyles();

    return (
        <div
            id="workspace-decisions"
            className={styles.actions}
            role="group"
            aria-label="Decision"
        >
            <Button
                id="workspace-decision-approved"
                appearance="secondary"
                shape="circular"
                className={styles.action}
                onClick={() => onDecide("approved")}
            >
                Approve
            </Button>
            <Button
                id="workspace-decision-rejected"
                appearance="secondary"
                shape="circular"
                className={styles.action}
                onClick={() => onDecide("rejected")}
            >
                Reject
            </Button>
        </div>
    );
}
