import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const informationRequestsOverviewArticle: HelpArticleDefinition = {
    id: "information-requests-overview",
    title: "Information Requests overview",
    summary: "What an Information Request is, who takes part, where to find requests, and how they continue or stop.",
    keywords: ["request", "questionnaire", "collect information", "evidence", "parties", "assigned work", "standing", "lapse"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    related: ["request-creating", "request-templates", "request-operations"],
    blocks: [
        {
            kind: "paragraph",
            text: "An Information Request asks named people for specific information on an Exchange: typed answers, documents, and confirmations, organized in sections. Each request keeps a record of what was asked, what was submitted, how it was reviewed, and what was decided.",
        },
        {
            kind: "paragraph",
            text: "Information Requests are included in the Personal and Business plans. The plan of the request's owner applies, so people who respond or review can do so whatever their own plan is. See [Plans and allowances](plans-and-allowances) for the limits.",
        },
        {kind: "heading", text: "Where requests appear"},
        {
            kind: "list",
            items: [
                "Open an Exchange and select its **Information Requests** tab. It lists the requests you may see, with their status, due time, progress, and your roles. The button on each row names your next action: **Finish setup**, **Respond**, **Review**, **Manage**, or **View**. **New Information Request** appears when you may create one.",
                "**Assigned to you** in the main menu lists every open request where you hold a role, with its Exchange, and the reviews waiting for you.",
            ],
        },
        {kind: "heading", text: "Who takes part"},
        {
            kind: "table",
            columns: ["Party", "What they do"],
            rows: [
                ["Subject", "The person or thing the information is about. A Subject does not answer or confirm."],
                ["Contributor", "Answers the requested items."],
                ["Preparer", "Answers the requested items."],
                ["Attestor", "Confirms the response where the template asks for a confirmation."],
                ["Reviewer", "Reviews submissions in the stages the template sets."],
                ["Decision Maker", "Manages the request. Every request needs one before it is issued."],
            ],
        },
        {kind: "heading", text: "Lifecycle"},
        {
            kind: "paragraph",
            text: "A request starts as a draft, is issued to its parties, is in progress while they answer, and is closed once its submissions are complete and accepted. It can also be cancelled, replaced by a follow-up, or expire when its due date policy says so. A finished request stays readable. If you issue a request while its Exchange is still Pending, the parties can read it, but answers and files are accepted only once the Exchange is Active.",
        },
        {
            kind: "paragraph",
            text: "To work through a request, start with [Creating a request](request-creating), [Issuing and following up a request](request-issuing), and [Due dates and reminders](request-due-dates). Parties answer and submit as described in [Opening a request from an access link](request-access), [Answering and submitting](request-submission), [Confirmations, parts, and amendments](request-submission-confirmations), and [Providing files](request-evidence). Reviewers use [Reviewing submissions](request-review), [Findings, corrections, and appeals](request-review-findings), and [Accepted facts, decisions, and corrections](request-outcomes). To prepare reusable questions, see [Building a template](request-templates), [Publishing templates and conditional answers](request-template-publishing), and [Template versions and copies](request-template-versions). Managers follow all requests in [Operations queue](request-operations), [Clocks, notices, and audit history](request-operations-records), and [Record preservation, retention, and disposal](record-preservation).",
        },
        {kind: "heading", text: "Standing labels"},
        {
            kind: "paragraph",
            text: "When a request cannot continue normally, its page and its row in the **Information Requests** tab show a label. Only the people who manage the request see the reason.",
        },
        {
            kind: "table",
            columns: ["Label", "What it means"],
            rows: [
                ["Continuing as issued", "The owner's plan lapsed or its trial ended. People can still answer, review, and decide, but new requests and follow-ups are unavailable."],
                ["Read only", "A draft that its owner cannot issue or change right now. It can still be cancelled, and it never keeps the Exchange from ending."],
                ["Changes paused", "The owner's account is suspended. Nothing on the request can change until it is restored."],
                ["Stopped", "The request accepts no further answers or changes. What was recorded stays readable, and managers can still cancel or replace it."],
            ],
        },
        {kind: "heading", text: "When the Exchange stops"},
        {
            kind: "list",
            items: [
                "Rejected or rescinded: every request that has not finished is cancelled, and respondent access ends. The history is kept and the Exchange's owners keep read-only access.",
                "Deleted: respondent access ends at once and unfinished requests are cancelled. The owner can read the record but can no longer change anything.",
                "Ended: existing requests stay readable, but no more responses can be saved and no new outcome or follow-up can be recorded.",
            ],
        },
    ],
};
