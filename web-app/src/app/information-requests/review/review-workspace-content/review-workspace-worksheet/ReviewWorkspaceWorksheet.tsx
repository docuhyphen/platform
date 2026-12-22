import {InformationRequestReviewDto, InformationRequestReviewItemDto} from "../../../../models/models.tsx";
import ReviewCorrectionSummary from "../../review-correction-summary/ReviewCorrectionSummary.tsx";
import ReviewItemCard from "../../review-item-card/ReviewItemCard.tsx";
import ReviewStagePicker from "../../review-stage-picker/ReviewStagePicker.tsx";
import ReviewWorksheetActions from "../../review-worksheet-actions/ReviewWorksheetActions.tsx";
import {useInformationRequestReview} from "../../useInformationRequestReview.ts";
import {ReviewManagement} from "../../useReviewManagement.ts";
import {reviewItemLabel} from "../../reviewLabels.ts";
import {useReviewWorkspaceWorksheetStyles} from "./ReviewWorkspaceWorksheetStyles.tsx";

interface ReviewWorkspaceWorksheetProps
{
    requestId: string;
    review: InformationRequestReviewDto;
    work: ReturnType<typeof useInformationRequestReview>;
    management: ReviewManagement;
    onAddFinding: (item: InformationRequestReviewItemDto, asManager: boolean) => void;
}

const ReviewWorkspaceWorksheet = ({requestId, review, work, management, onAddFinding}: ReviewWorkspaceWorksheetProps) =>
{
    const styles = useReviewWorkspaceWorksheetStyles();
    const {scope, choices, drafts, changed, busy} = work;
    const decidable = new Set(scope?.itemIds ?? []);
    const requirementLabel = (requirementId: string) => {
        const item = review.items.find(candidate => candidate.requirementId === requirementId);
        return item ? reviewItemLabel(item) : "Requested item";
    };

    return (
        <>
            {scope && choices.length > 1 && (
                <ReviewStagePicker choices={choices}
                                   chosenId={scope.worksheet.assignmentId}
                                   busy={busy}
                                   onChoose={work.chooseAssignment}/>
            )}
            <div id={"information-request-review-items"}
                 className={styles.items}>
                {review.items.filter(item => item.reviewed).map(item => (
                    <ReviewItemCard key={item.submissionItemId}
                                    requestId={requestId}
                                    item={item}
                                    label={reviewItemLabel(item)}
                                    review={review}
                                    management={management}
                                    draft={drafts[item.submissionItemId]}
                                    assignmentId={scope?.worksheet.assignmentId}
                                    decidable={decidable.has(item.submissionItemId)}
                                    busy={busy}
                                    onChange={change => work.updateDraft(item.submissionItemId, change)}
                                    onAddFinding={() => onAddFinding(item, false)}
                                    onAddManagerFinding={() => onAddFinding(item, true)}/>
                ))}
            </div>
            {review.correction && (
                <ReviewCorrectionSummary correction={review.correction}
                                         remediations={review.remediations}
                                         labelOf={requirementLabel}/>
            )}
            {scope && (
                <ReviewWorksheetActions busy={busy}
                                        changedCount={changed.length}
                                        onSave={() => void work.saveWorksheet()}
                                        onRecord={() => void work.recordDecisions()}/>
            )}
        </>
    );
};

export default ReviewWorkspaceWorksheet;
