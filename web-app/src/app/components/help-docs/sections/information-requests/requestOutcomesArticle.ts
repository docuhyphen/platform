import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestOutcomesArticle: HelpArticleDefinition = {
    id: "request-outcomes",
    title: "Accepted facts, decisions, and corrections",
    summary: "Keep accepted answers for reuse, record what your process decided, and record corrections a subject asked for.",
    keywords: ["accepted fact", "promote", "reuse", "business decision", "reconsider", "appeal", "correction", "revoke", "outcomes"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Reviewing and decisions",
    related: ["request-review-findings", "request-review", "request-operations-records"],
    blocks: [
        {
            kind: "paragraph",
            text: "Once a request is issued, its page shows its outcomes: answers kept for reuse, what your own process decided, and corrections a subject asked for. Each is recorded beside the submission, which itself never changes.",
        },
        {kind: "heading", text: "Accepted facts"},
        {
            kind: "paragraph",
            text: "**Answers you can promote** lists the typed answers of the current submissions. Promoting an answer keeps it as a fact that a later request about the same subject can reuse.",
        },
        {
            kind: "steps",
            items: [
                "Select **Promote** next to the answer.",
                "Enter a **Purpose** and a **Reuse policy basis** as short lowercase keys.",
                "Choose **Who may see it**: the requesting side only, or the responding parties too.",
                "Optionally set **Valid from**, **Valid until**, and **Stop offering it after**. If files in the same submission support the answer, choose which versions to keep in **Supporting evidence to keep with the fact**.",
                "Confirm.",
            ],
        },
        {
            kind: "paragraph",
            text: "An answer that needs review can be promoted once its review accepts it. The request must name a single subject whose processing is not restricted. When an answer cannot be promoted, the row says why instead of showing **Promote**.",
        },
        {
            kind: "paragraph",
            text: "**Promoted facts** shows each fact's standing: as submitted or accepted by review, current, expired, or differing from another current fact about the same subject. Select **Revoke** and give a reason to stop a fact from being offered. The revocation stays in the request history.",
        },
        {
            kind: "paragraph",
            text: "When a later request reuses a fact, the respondent sees it only if the fact is visible to responding parties. It is used only after they confirm it is still accurate.",
        },
        {kind: "heading", text: "Business decisions"},
        {
            kind: "paragraph",
            text: "Select **Record decision** to record what your own process decided because of the request. Enter the **Process** and **Outcome** as short lowercase keys, when it was **Decided**, and optionally a **Reason reference** and an **External reference**. The time cannot be in the future.",
        },
        {
            kind: "paragraph",
            text: "The latest decision of a process can be followed by **Reconsider** or **Appeal**. Earlier decisions stay listed. A business decision is a record only. It does not change the request, its review, or the Exchange.",
        },
        {kind: "heading", text: "Corrections"},
        {
            kind: "paragraph",
            text: "When a subject asks for a submitted answer to be corrected, use **Corrections** to record the corrected value or note with a reason, a purpose, and a policy basis. If the request names several subjects, choose the one who asked. The submitted answer is kept unchanged and the correction is audited. Facts from the corrected item stay in history but can no longer be reused, and the item cannot be promoted again.",
        },
        {kind: "heading", text: "Who can record each"},
        {
            kind: "table",
            columns: ["Outcome", "Who can record it"],
            rows: [
                ["Accepted facts", "The people who manage the request, such as the Exchange owner or its Decision Maker."],
                ["Business decisions", "The same people. Only they can see the decisions. Respondents and reviewers cannot."],
                ["Corrections", "The account that owns the request: a personal owner, or in an organization someone with privacy management, such as an Organization Owner or Administrator."],
            ],
        },
        {
            kind: "paragraph",
            text: "Facts and decisions cannot be recorded on a request marked **Changes paused** or **Stopped**, or once the Exchange is no longer active. Revoking a fact stays possible after a request closes. Promoting a fact from a protected item needs a recent verification. See [Roles and permissions](role-permission-matrix).",
        },
    ],
};
