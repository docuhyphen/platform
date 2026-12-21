import {Button, MessageBarBody} from "@fluentui/react-components";
import {useWorkflowScopeViolationStyles} from "./WorkflowScopeViolationStyles.tsx";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props
{
    message: string | null;
    onBack: () => void;
}

const WorkflowScopeViolation = ({message, onBack}: Props) =>
{
    const styles = useWorkflowScopeViolationStyles();

    return (
        <div
            id={"platform-workflow-scope-violation"}
            className={styles.container}>
            <DismissibleMessageBar id={"workflow-designer-container-message-bar"}
                                   intent={"error"}
                                   resetKey={message}>
                <MessageBarBody id={"workflow-designer-error-message-bar-body"}>{message}</MessageBarBody>
            </DismissibleMessageBar>
            <Button
                id={"platform-workflow-scope-violation-back"}
                appearance={"secondary"}
                shape={"circular"}
                onClick={onBack}>
                Back to platform content
            </Button>
        </div>
    );
};

export default WorkflowScopeViolation;
