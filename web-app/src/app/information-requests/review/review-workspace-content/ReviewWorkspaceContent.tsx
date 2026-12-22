import {useState} from "react";
import {Button, MessageBarBody} from "@fluentui/react-components";
import {InformationRequestReviewItemDto} from "../../../models/models.tsx";
import ReviewAssignmentsPanel from "../review-assignments-panel/ReviewAssignmentsPanel.tsx";
import ReviewDecisionHistory from "../review-decision-history/ReviewDecisionHistory.tsx";
import ReviewFindingDialog from "../review-finding-dialog/ReviewFindingDialog.tsx";
import ReviewHeader from "../review-header/ReviewHeader.tsx";
import ReviewLoadState from "../review-load-state/ReviewLoadState.tsx";
import ReviewReasonDialog from "../review-reason-dialog/ReviewReasonDialog.tsx";
import ReviewStageSummary from "../review-stage-summary/ReviewStageSummary.tsx";
import ReviewSupplementAction from "../review-supplement-action/ReviewSupplementAction.tsx";
import ReviewVerificationPanel from "../review-verification-panel/ReviewVerificationPanel.tsx";
import {useInformationRequestReview} from "../useInformationRequestReview.ts";
import {useReviewManagement} from "../useReviewManagement.ts";
import {reviewItemLabel} from "../reviewLabels.ts";
import ReviewWorkspaceWorksheet from "./review-workspace-worksheet/ReviewWorkspaceWorksheet.tsx";
import {useReviewWorkspaceContentStyles} from "./ReviewWorkspaceContentStyles.tsx";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props
{
    requestId: string;
    reviewId: string;
}

const ReviewWorkspaceContent = ({requestId, reviewId}: Props) =>
{
    const styles = useReviewWorkspaceContentStyles();
    const work = useInformationRequestReview(requestId, reviewId);
    const {review, busy, message, load} = work;
    const management = useReviewManagement(requestId, review, load, work.feedback);
    const [finding, setFinding] = useState<{ item: InformationRequestReviewItemDto; asManager: boolean } | null>(null);
    const [reconsidering, setReconsidering] = useState(false);

    if (!review)
    {
        return (
            <ReviewLoadState message={message}
                             onRetry={() => void load()}/>
        );
    }

    const itemLabel = (submissionItemId: string) =>
    {
        const item = review.items.find(candidate => candidate.submissionItemId === submissionItemId);
        return item ? reviewItemLabel(item) : "Requested item";
    };

    return (
        <div id={"information-request-review-workspace"}
             className={styles.workspace}>
            <ReviewHeader review={review.review}/>
            <ReviewVerificationPanel awaiting={review.itemsAwaitingStepUp}
                                     onVerified={() => void load()}/>
            {message && !finding && (
                <DismissibleMessageBar id={"information-request-review-message"}
                                       intent={message.intent}
                                       resetKey={message.text}>
                    <MessageBarBody id={"information-request-review-message-body"}>{message.text}</MessageBarBody>
                </DismissibleMessageBar>
            )}
            {review.canReconsider && (
                <Button id={"information-request-review-reconsider"}
                        appearance={"secondary"}
                        shape={"circular"}
                        disabled={management.busy}
                        onClick={() => setReconsidering(true)}>
                    Reconsider
                </Button>
            )}
            {review.canRequestSupplement && review.requestETag && (
                <ReviewSupplementAction requestId={requestId}
                                        requestETag={review.requestETag}
                                        onChanged={() => void load()}/>
            )}
            <ReviewStageSummary stages={review.stages}/>
            <ReviewAssignmentsPanel review={review}
                                    management={management}/>
            <ReviewWorkspaceWorksheet requestId={requestId}
                                      review={review}
                                      work={work}
                                      management={management}
                                      onAddFinding={(item, asManager) => setFinding({item, asManager})}/>
            <ReviewDecisionHistory review={review}
                                   labelOf={itemLabel}/>
            {finding && (
                <ReviewFindingDialog item={finding.item}
                                     message={message}
                                     label={reviewItemLabel(finding.item)}
                                     earlierFindings={review.earlierFindings.filter(earlier =>
                                         earlier.reviewId === review.review.priorReviewId && earlier.requirementId === finding.item.requirementId)}
                                     busy={busy}
                                     onConfirm={request => void work.recordFinding(request, finding.asManager)
                                         .then(recorded => recorded && setFinding(null))}
                                     onDismiss={() => setFinding(null)}/>
            )}
            {reconsidering && (
                <ReviewReasonDialog id={"information-request-review-reconsider-dialog"}
                                    title={"Reconsider this review"}
                                    explanation={"A reconsideration opens a new review of the same submission. The current decisions stay in the history."}
                                    confirmLabel={"Reconsider"}
                                    busy={management.busy}
                                    message={management.message}
                                    onConfirm={reason => void management.reconsider(reason)
                                        .then(done => done && setReconsidering(false))}
                                    onDismiss={() => setReconsidering(false)}/>
            )}
        </div>
    );
};

export default ReviewWorkspaceContent;
