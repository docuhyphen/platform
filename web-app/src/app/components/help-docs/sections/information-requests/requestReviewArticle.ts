import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestReviewArticle: HelpArticleDefinition = {
    id: "request-review",
    title: "Reviewing submissions",
    summary: "Open the reviews assigned to you, record a decision on each item, and manage who reviews each stage.",
    keywords: ["review", "reviewer", "decision", "approve", "reject", "worksheet", "stage", "assign reviewer", "recuse", "delegate"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Reviewing and decisions",
    related: ["request-review-findings", "request-outcomes", "request-operations"],
    blocks: [
        {
            kind: "paragraph",
            text: "When a template routes work to a reviewer, each submission waits for review before the request can complete. An item goes to review when the template requires it, when it was answered with an exception and the template requires review for exceptions, or when its files are **Ready for review** or ask for a waiver.",
        },
        {kind: "heading", text: "Review stages"},
        {
            kind: "paragraph",
            text: "A template can review in stages, one after another or side by side. Each stage covers some sections and has a rule for how reviewers decide an item, for example the first reviewer decides, or every reviewer must agree. A stage can exclude people who answered or confirmed the submission. People who manage the request see its stages. Respondents see only the outcome of each review.",
        },
        {kind: "heading", text: "Open your reviews"},
        {
            kind: "paragraph",
            text: "Open **Assigned to you**, or select **Review** on the Exchange's Information Requests tab. The review shows each routed item as it was submitted. If a list does not load, select **Try again**.",
        },
        {
            kind: "paragraph",
            text: "Items you are not allowed to read show only that they exist and where they stand. Protected items also need a recent verification: the review says how many are waiting, and you select **Verify again** and confirm with your account to see them. Verification lasts 5 minutes.",
        },
        {kind: "heading", text: "Work on an item"},
        {
            kind: "list",
            items: [
                "Select **Preview** or **Download** to open the exact file version that was submitted.",
                "Select **Comment** to add to the item's conversation. A comment marked **Reviewers only** is never shown to the respondent.",
                "A person who manages the request's reviews can select **Add finding** on any item, or **Override** a decision while a stage that allows it is open. An override needs a reason.",
            ],
        },
        {kind: "heading", text: "Record decisions"},
        {
            kind: "steps",
            items: [
                "If you review more than one open stage, choose one in **Stage you are deciding**.",
                "For each item choose a decision and add a reason.",
                "Select **Save worksheet** to keep your choices as a draft.",
                "Select **Record decisions**. Recorded decisions cannot be changed.",
            ],
        },
        {
            kind: "table",
            columns: ["Decision", "What it needs"],
            rows: [
                ["**Satisfied**", "Nothing more."],
                ["**Satisfied with exception**", "A reason."],
                ["**Waived**", "A reason. Only where the template allows the item to be waived."],
                ["**Changes required**", "A finding on the item first. The respondent must correct it."],
                ["**Rejected**", "A finding on the item first."],
            ],
        },
        {
            kind: "paragraph",
            text: "If your worksheet changed elsewhere, saving is refused and the latest review is shown with your unsaved choices kept. Save again, then record.",
        },
        {kind: "heading", text: "Assign reviewers"},
        {
            kind: "paragraph",
            text: "A new review waits for its first reviewer. People who manage the request find each review under **Reviews** on the request's page, where **Open review** shows where each item stands. The reviewers panel lists who reviews each stage.",
        },
        {
            kind: "list",
            items: [
                "Select **Assign reviewer** to give a reviewer a stage. You can set an optional **Due** time that has not already passed.",
                "Select **Remove** to take an assignment back. A reason is needed.",
                "An assigned reviewer can **Recuse** or **Delegate** the stage to another reviewer. Managers can delegate another reviewer's assignment.",
                "Nobody can review a stage twice, and nobody can be assigned to the same stage twice through different parties.",
            ],
        },
        {
            kind: "paragraph",
            text: "Reviews you can open are available whatever your own plan. See [Plans and allowances](plans-and-allowances) for what the person who owns the request needs.",
        },
        {kind: "heading", text: "Asking for more information"},
        {
            kind: "paragraph",
            text: "When a submission needs more than a correction, select **Request more information** on the review and choose a reason. This starts a follow-up request on the same Exchange, which whoever manages the request then issues.",
        },
    ],
};
