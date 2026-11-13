import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestOperationsRecordsArticle: HelpArticleDefinition = {
    id: "request-operations-records",
    title: "Clocks, notices, and audit history",
    summary: "Read a request's clocks, notices, audit history, and records, and export its record.",
    keywords: ["clock", "notice", "delivery", "undeliverable", "audit", "export", "hash", "transfer region", "history"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Operations and records",
    related: ["request-operations", "request-due-dates", "record-preservation"],
    blocks: [
        {
            kind: "paragraph",
            text: "Select a request in the [Operations queue](request-operations) to see four tabs about it. They are open only to people who manage the request: the Exchange owner or a Decision Maker.",
        },
        {kind: "heading", text: "Clocks"},
        {
            kind: "paragraph",
            text: "Each clock shows whether it is running, paused, or stopped, when it is due, its policy version, its urgency, and its history: started, paused, resumed, extended, reminders, overdue, escalated, and stopped. A clock keeps the policy version it started with, so a new policy version affects only clocks started later. When a request finishes or its Exchange ends, its clocks stop.",
        },
        {
            kind: "paragraph",
            text: "While the owner's account is suspended, no clock sends reminders or overdue notices or can be changed. Anything that came due in the meantime takes effect shortly after the suspension ends. Select **Manage this request** to open the request's page, where you pause, resume, or extend a clock. See [Due dates and reminders](request-due-dates).",
        },
        {kind: "heading", text: "Notices"},
        {
            kind: "paragraph",
            text: "The Notices tab lists reminder, overdue, and amendment notices with their delivery state, the masked address they went to, the subject sent, and every delivery attempt. A retry sends exactly the same content as the first attempt.",
        },
        {
            kind: "paragraph",
            text: "A notice is marked undeliverable instead of being sent when:",
        },
        {
            kind: "list",
            items: [
                "The party has no email address on file.",
                "The party was removed or reassigned. The notice is never redirected to the new holder.",
                "The request has finished, apart from the overdue notice that ended it.",
                "The Exchange was rejected, rescinded, or deleted.",
                "The owner's account is suspended or the request no longer allows reminders.",
            ],
        },
        {kind: "heading", text: "Audit history"},
        {
            kind: "paragraph",
            text: "The Audit history tab lists the request's audit records, newest first, with their outcome and whether they are sealed. Use **Previous** and **Next** to move between pages. Each record says who acted: a person, a respondent using an access link, an application, a workflow, or the system. Values that are not approved for display are withheld and counted instead of shown, and a follow-up or replacement request is named only when you can open it.",
        },
        {
            kind: "paragraph",
            text: "Changes to access are recorded too: creating, replacing, and revoking an access link, linking a participant to an account, and each verification a respondent completes. Contact codes and addresses are never recorded. A reconciliation compares every recorded change to the request with its audit record and reports any that do not match.",
        },
        {kind: "heading", text: "Records"},
        {
            kind: "paragraph",
            text: "The Records tab says whether the request can be disposed of yet and when it becomes eligible, lists every preservation hold that covers it, and lets people who manage holds place one. See [Record preservation, retention, and disposal](record-preservation).",
        },
        {
            kind: "steps",
            items: [
                "Optionally enter a **Transfer region** to say where the export is sent. A region the owner may not transfer to is refused.",
                "Select **Create export** to freeze the request's whole record.",
                "Select **Download** to save it. DocuHyphen checks the export's hash first and will not download one whose content no longer matches.",
            ],
        },
        {
            kind: "paragraph",
            text: "Each export lists its hash, size, storage location, and transfer decision. An export that includes confidential information says so, and reading it asks you to verify again. An export names a replacement request, or the request behind a reused accepted fact, only when you could open that request, and the page says how many it left out. Each owner can make up to 100 record exports a day. The next one then says when to try again.",
        },
    ],
};
