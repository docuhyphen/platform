import {MessageBarBody} from "@fluentui/react-components";
import {ExecutionStandingNoticeText} from "../executionStandingText.ts";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props
{
    id: string;
    notice: ExecutionStandingNoticeText | null;
}

const StandingNotice = ({id, notice}: Props) =>
{
    if (!notice) return null;

    return (
        <div id={id}
             role={"status"}
             aria-live={"polite"}>
            <DismissibleMessageBar id={`${id}-message`}
                                   intent={notice.intent}
                                   resetKey={notice.text}>
                <MessageBarBody id={`${id}-message-body`}>{notice.text}</MessageBarBody>
            </DismissibleMessageBar>
        </div>
    );
};

export default StandingNotice;
