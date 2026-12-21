import {Button, MessageBarActions, MessageBarBody} from "@fluentui/react-components";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props {
    id: string;
    message: string;
    onRetry: () => void;
}

const InformationRequestLoadError = ({id, message, onRetry}: Props) => (
    <DismissibleMessageBar id={id}
                           intent={"error"}
                           role={"alert"}
                           resetKey={message}>
        <MessageBarBody id={`${id}-body`}>{message}</MessageBarBody>
        <MessageBarActions id={`${id}-actions`}>
            <Button id={`${id}-retry`}
                    appearance={"secondary"}
                    shape={"circular"}
                    size={"small"}
                    onClick={onRetry}>
                Try again
            </Button>
        </MessageBarActions>
    </DismissibleMessageBar>
);

export default InformationRequestLoadError;
