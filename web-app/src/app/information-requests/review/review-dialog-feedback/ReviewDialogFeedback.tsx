import {MessageBarBody} from "@fluentui/react-components";
import {ReviewMessage} from "../useReviewFeedback.ts";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props {
    id: string;
    message?: ReviewMessage | null;
}

const ReviewDialogFeedback = ({id, message}: Props) => message && message.intent !== "success" ? (
    <DismissibleMessageBar id={id}
                           key={message.text}
                           intent={message.intent}
                           resetKey={message.text}>
        <MessageBarBody id={`${id}-body`}>{message.text}</MessageBarBody>
    </DismissibleMessageBar>
) : null;

export default ReviewDialogFeedback;