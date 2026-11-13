import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestOperationsArticle: HelpArticleDefinition = {
    id: "request-operations",
    title: "Operations queue",
    summary: "Follow every Information Request you own, send reminders, export the queue, and set due date policies.",
    keywords: ["queue", "service level", "overdue", "reminder", "export csv", "due date policy", "working hours", "audit search", "privacy"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Operations and records",
    related: ["request-due-dates", "request-operations-records", "record-preservation"],
    blocks: [
        {
            kind: "paragraph",
            text: "The operations queue lists the Information Requests you own, with how long each has been open, its service level, the notices it has sent, and anything that needs attention. Use it to find late requests and chase them.",
        },
        {kind: "heading", text: "Find the page and see what you can"},
        {
            kind: "paragraph",
            text: "Select **Information Request operations** in the top menu. It appears only when your plan includes Information Requests. In your personal workspace you see your own requests. In an organization, Organization Owners and Administrators see all of the organization's requests, and other members see a notice instead. Each request's clocks, notices, audit history, and records open only for people who manage that request: the Exchange owner or a Decision Maker. Switching workspace shows only what that workspace holds. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Service levels"},
        {
            kind: "table",
            columns: ["Level", "Meaning"],
            rows: [
                ["On track", "Every running clock is before its reminder window."],
                ["Due soon", "A clock is inside the reminder window before it is due."],
                ["Overdue", "A clock passed its due time, even if it was later paused or stopped."],
                ["Paused", "A clock is paused and has not passed its due time."],
                ["Met", "The clocks stopped on or before their due time, or while paused."],
                ["No clock", "The request runs without a clock."],
            ],
        },
        {
            kind: "paragraph",
            text: "The most urgent clock sets a request's level. Rows with **Continuing as issued**, **Changes paused**, or **Stopped** show why when you point at the label. See [Information Requests overview](information-requests-overview).",
        },
        {kind: "heading", text: "Filter the queue"},
        {
            kind: "list",
            items: [
                "**State** chooses which states the queue lists. It starts with draft, issued, and in progress requests.",
                "**Search** finds a title or the start of a request id.",
                "**Exchange** lists only the requests of one Exchange you can open.",
                "**Assigned to** lists the requests of you or of a party you have already seen in the queue.",
                "**Exception kinds** lists requests with the exceptions you choose, and **Exceptions only** lists requests with undeliverable or failed notices, escalated clocks, skipped automations, or failing event deliveries.",
                "People who manage preservation holds also see **Place hold** on each row. See [Record preservation, retention, and disposal](record-preservation).",
            ],
        },
        {kind: "heading", text: "Send reminders and export"},
        {
            kind: "steps",
            items: [
                "Select issued or in progress requests, up to 100 at a time.",
                "Select **Send reminders** and confirm.",
                "Check each request's Notices tab to see delivery. See [Clocks, notices, and audit history](request-operations-records).",
            ],
        },
        {
            kind: "paragraph",
            text: "Each responding party who still has an item to provide is sent a reminder. Drafts and finished requests take no reminder, and a request reminded in the last 24 hours is skipped. The page tells you when it can be reminded again. Organization Owners and Administrators send reminders for the organization's requests. Select **Export CSV** to download every request that matches the current filters, with times in UTC.",
        },
        {kind: "heading", text: "Due date policies"},
        {
            kind: "paragraph",
            text: "Open the **Due date policies** tab to set how long a request has, in calendar time or business hours, when reminders go out, and what happens when it is due. Clocks use these policies. See [Due dates and reminders](request-due-dates).",
        },
        {
            kind: "list",
            items: [
                "Business hours count only the periods under **Working hours**, skipping holidays. A day can have several periods, and a period set to **Until midnight** ends with its day.",
                "Under **Notice wording**, choose the reminder and overdue notice communications. If you do not, the platform wording is used.",
                "Leave **Escalate after** empty to never escalate. Enter 0 to escalate at the due time.",
                "Each change publishes a new version. **Versions** lists every published version with its hours, holidays, and notice wording.",
            ],
        },
        {kind: "heading", text: "Privacy and audit search"},
        {
            kind: "list",
            items: [
                "**Privacy**, for people who manage privacy, lists the subjects your requests name and records requests about them. See [Record preservation, retention, and disposal](record-preservation).",
                "**Audit search** searches the audit record of every request you own, by request, event, actor, and time, together with your templates, due date policies, and privacy requests. Each result offers **This actor** and **This request** to narrow the search.",
            ],
        },
    ],
};
