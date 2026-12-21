import {Button, MessageBarActions, MessageBarBody} from "@fluentui/react-components";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props {
    message: string;
    onRetry: () => void;
}

const SubmissionLoadError = ({message, onRetry}: Props) => (
    <DismissibleMessageBar id={"information-request-submission-load-error"}
                           intent={"error"}
                           resetKey={message}>
        <MessageBarBody id={"information-request-submission-load-error-body"}>{message}</MessageBarBody>
        <MessageBarActions id={"information-request-submission-load-error-actions"}>
            <Button id={"information-request-submission-retry"}
                    appearance={"secondary"}
                    shape={"circular"}
                    size={"small"}
                    onClick={onRetry}>
                Try again
            </Button>
        </MessageBarActions>
    </DismissibleMessageBar>
);

export default SubmissionLoadError;
