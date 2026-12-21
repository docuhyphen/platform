import {MessageBarBody} from "@fluentui/react-components";
import {InformationRequestState, InformationRequestSubmissionResultDto} from "../../../models/models.tsx";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props
{
    correctionOpen: boolean;
    error: string | null;
    result: InformationRequestSubmissionResultDto | null;
}

const SubmissionPanelMessages = ({correctionOpen, error, result}: Props) => (
    <>
        {correctionOpen && (
            <DismissibleMessageBar id={"information-request-submission-correction"}
                                   intent={"info"}
                                   resetKey={correctionOpen}>
                <MessageBarBody id={"information-request-submission-correction-body"}>
                    This part was returned for correction. Correct the items listed under Review results, then
                    submit it again.
                </MessageBarBody>
            </DismissibleMessageBar>
        )}
        {error && (
            <DismissibleMessageBar id={"information-request-submission-error"}
                                   intent={"error"}
                                   resetKey={error}>
                <MessageBarBody id={"information-request-submission-error-body"}>{error}</MessageBarBody>
            </DismissibleMessageBar>
        )}
        {result && (
            <DismissibleMessageBar id={"information-request-submission-result"}
                                   intent={"success"}
                                   resetKey={result}>
                <MessageBarBody id={"information-request-submission-result-body"}>
                    {`Submission ${result.submission.packageNumber} was recorded.`}
                    {result.requestState === InformationRequestState.CLOSED && " This request is now complete."}
                </MessageBarBody>
            </DismissibleMessageBar>
        )}
    </>
);

export default SubmissionPanelMessages;
