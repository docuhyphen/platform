import {Button, MessageBarActions, MessageBarBody} from "@fluentui/react-components";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props {
    error: string | null;
    notice: string | null;
    onRetry?: () => void;
}

const AuthorWorkspaceMessages = ({error, notice, onRetry}: Props) => (
    <>
        {error && (
            <DismissibleMessageBar id={"information-request-author-error"}
                                   intent={"error"}
                                   role={"alert"}
                                   resetKey={error}>
                <MessageBarBody id={"information-request-author-error-body"}>{error}</MessageBarBody>
                {onRetry && (
                    <MessageBarActions id={"information-request-author-error-actions"}>
                        <Button id={"information-request-author-retry"}
                                shape={"circular"}
                                onClick={onRetry}>Try again</Button>
                    </MessageBarActions>
                )}
            </DismissibleMessageBar>
        )}
        <div id={"information-request-author-status"}
             role={"status"}
             aria-live={"polite"}>
            {notice && (
                <DismissibleMessageBar id={"information-request-author-notice"}
                                       intent={"info"}
                                       resetKey={notice}>
                    <MessageBarBody id={"information-request-author-notice-body"}>{notice}</MessageBarBody>
                </DismissibleMessageBar>
            )}
        </div>
    </>
);

export default AuthorWorkspaceMessages;
