import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestDueDatesArticle: HelpArticleDefinition = {
    id: "request-due-dates",
    title: "Due dates and reminders",
    summary: "Start, pause, resume, and extend a request's due date clock, and see who receives reminders.",
    keywords: ["deadline", "clock", "overdue", "reminder", "urgency", "extend", "pause", "sla", "due policy"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    related: ["request-issuing", "request-operations", "request-operations-records"],
    blocks: [
        {
            kind: "paragraph",
            text: "A clock measures how long the people answering a request have to respond. It sends reminders as the due time approaches and an overdue notice when it passes. A request can have several clocks, each started from a due date policy.",
        },
        {kind: "heading", text: "Start a clock"},
        {
            kind: "steps",
            items: [
                "Open the request's page and find its clocks.",
                "Choose a **Due policy**. Policies are set up on the operations page, see [Operations queue](request-operations), and are offered only in the workspace that owns the request.",
                "Choose an **Urgency**: Standard or Urgent.",
                "Enter a **Clock key**, a short name for this clock. Use lowercase letters, digits, dots, dashes, or underscores, starting with a letter or digit, up to 64 characters.",
                "Select **Start clock**. Time counts from the moment you select it, and the saved clock shows its due time.",
            ],
        },
        {kind: "heading", text: "Pause, resume, and extend"},
        {
            kind: "list",
            items: [
                "**Pause** stops a running clock. **Resume** starts a paused clock again.",
                "**Extend** adds minutes to a running or paused clock. Enter the **Minutes to add**.",
                "Each change asks for a **Reason**, a short lowercase key such as `respondent.requested`, and is kept in the clock's history.",
            ],
        },
        {kind: "heading", text: "When clocks wait or pause"},
        {
            kind: "list",
            items: [
                "Before the Exchange is accepted, nobody can answer, so a clock sends no reminders, overdue notices, or expiry. After acceptance it counts its whole time from that moment, and its history shows **Counting reset**.",
                "When everything asked for has been submitted and the request waits only for review or closing, running clocks pause by themselves. They resume with the time they had left if an item is returned for correction or the submission is withdrawn.",
                "A clock you paused yourself stays paused until you resume it.",
            ],
        },
        {kind: "heading", text: "Who is reminded"},
        {
            kind: "paragraph",
            text: "Reminders and overdue notices go only to the responding parties who still have items to provide, either not yet submitted or returned for correction. This applies to clock notices and to **Send reminders**, which you can use from the operations page. Someone holding several responding roles gets one reminder. A notice owed to a group goes to each active member with an email address.",
        },
        {kind: "heading", text: "Notices that fail"},
        {
            kind: "paragraph",
            text: "If a notice cannot be prepared, it is tried again later. After five failed tries it is marked failed, and the operations queue lists the request under failed notices. A value in a communication that cannot be filled in does not stop the notice. It is sent with the token left as written. See [Clocks, notices, and audit history](request-operations-records).",
        },
    ],
};
