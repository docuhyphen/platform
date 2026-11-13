import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestReviewFindingsArticle: HelpArticleDefinition = {
    id: "request-review-findings",
    title: "Findings, corrections, and appeals",
    summary: "Record findings on a submission, understand review outcomes, and handle corrections, appeals, and reconsideration.",
    keywords: ["finding", "correction", "appeal", "reconsider", "reconsideration", "outcome", "retest", "changes required", "review results"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Reviewing and decisions",
    related: ["request-review", "request-outcomes", "request-submission"],
    blocks: [
        {kind: "heading", text: "Findings"},
        {
            kind: "paragraph",
            text: "A finding explains what needs attention on an item. Select **Add finding** on an item to record a reason code, a description, a severity, who can see it, and what the respondent may change: the answer, one exact file, an added file, or nothing.",
        },
        {
            kind: "paragraph",
            text: "Findings shown to the respondent appear once the review is decided. The others stay with reviewers. A finding is never edited. A later review lists the earlier findings and records whether each is **Resolved** or **Still unresolved**.",
        },
        {kind: "heading", text: "Outcomes"},
        {
            kind: "paragraph",
            text: "When a review settles, its most severe item decision sets the outcome.",
        },
        {
            kind: "table",
            columns: ["Outcome", "What happens"],
            rows: [
                ["**Satisfied**", "The response is accepted."],
                ["**Satisfied with exception**", "The response is accepted, with the exception recorded."],
                ["**Changes requested**", "The respondent corrects the items marked **Changes required** and submits again."],
                ["**Rejected**", "The response is not accepted. The respondent can appeal."],
            ],
        },
        {
            kind: "paragraph",
            text: "Once the reviews accept the whole response, the request completes. Accepting a response does not change any Exchange fields and is not a business decision. See [Accepted facts, decisions, and corrections](request-outcomes). Reviewers and the people who manage the request can still read a finished review, but nothing in it changes.",
        },
        {kind: "heading", text: "Corrections"},
        {
            kind: "paragraph",
            text: "**Changes requested** returns only the items marked **Changes required**. Those items open for correction, and only the files a finding names can be replaced or withdrawn. Every other item stays locked.",
        },
        {
            kind: "paragraph",
            text: "The respondent sees **Review results** with the findings they may read and the items to correct, then submits again. The resubmission is reviewed again, and an unchanged item that was accepted before keeps its earlier decision. A submission can be withdrawn only until a reviewer is assigned, and never once it answers a correction.",
        },
        {kind: "heading", text: "Appeals and reconsideration"},
        {
            kind: "list",
            items: [
                "A respondent who submitted can select **Appeal** in **Review results** on a rejected review, or one whose correction is still open. Enter a reason and select **Send appeal**.",
                "A person who manages the request's reviews can select **Reconsider** on a settled review that can still be reopened, and give a reason. The request must not have finished.",
            ],
        },
        {
            kind: "paragraph",
            text: "Either one starts a new review of the same submission. The earlier review, its findings, and its decisions stay on record. A respondent can also select **Reply** on a finding shown to them and, once the review is decided, **Comment** on any item they can see. Submit any edited correction before reopening its review.",
        },
    ],
};
