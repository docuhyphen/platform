import {Button, MessageBarActions, MessageBarBody} from "@fluentui/react-components";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props {
    message: string;
    onRetry?: () => void;
}

const RespondentLoadError = ({message, onRetry}: Props) => (
    <DismissibleMessageBar id={"information-request-respondent-error"}
                           intent={"error"}
                           role={"alert"}
                           resetKey={message}>
        <MessageBarBody id={"information-request-respondent-error-body"}>{message}</MessageBarBody>
        {onRetry && (
            <MessageBarActions id={"information-request-respondent-error-actions"}>
                <Button id={"information-request-respondent-retry"}
                        appearance={"secondary"}
                        shape={"circular"}
                        size={"small"}
                        onClick={onRetry}>
                    Try again
                </Button>
            </MessageBarActions>
        )}
    </DismissibleMessageBar>
);

export default RespondentLoadError;
