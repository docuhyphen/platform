import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const deadlinesAndEscalationsArticle: HelpArticleDefinition = {
    id: "sla-and-escalations",
    title: "Deadlines and escalations",
    summary: "Give an Approval step a deadline and choose what happens when nobody decides in time.",
    keywords: ["sla", "deadline", "escalate", "auto-approve", "auto-reject", "overdue", "reminder", "timeout", "stalled approval"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["step-types", "assignees-and-portability", "building-a-workflow", "workflow-activity-monitoring"],
    blocks: [
        {
            kind: "paragraph",
            text: "A deadline stops an approval from waiting forever. When you add one to an Approval step, you also choose what happens if nobody decides in time. Deadlines apply to Approval steps only.",
        },
        {kind: "heading", text: "Set a deadline"},
        {
            kind: "steps",
            items: [
                "In the designer, open the **Steps** card and select the Approval step.",
                "Enter a number of minutes in **SLA (minutes)**. The time counts from when the step starts waiting. Leave it empty for no deadline.",
                "Choose an option in **When deadline is missed**.",
                "If you chose **Escalate to someone else**, add people under **Escalation targets**. See [Choosing assignees](assignees-and-portability).",
            ],
        },
        {kind: "heading", text: "What happens when the deadline passes"},
        {
            kind: "table",
            columns: ["Option", "What happens", "Good for"],
            rows: [
                ["**Reject automatically**", "The step is rejected and the workflow follows **On reject**.", "Strict gates where silence should block the work."],
                ["**Approve automatically**", "The step is approved and the workflow follows **On approve**.", "Low-risk gates where silence means consent."],
                ["**Escalate to someone else**", "The step passes to the escalation targets with a new deadline, and the run shows as Escalated.", "Approvals that need someone to take over."],
            ],
        },
        {
            kind: "paragraph",
            text: "Action is taken shortly after the deadline passes, not at the exact minute. A step is escalated or decided automatically only once.",
        },
        {kind: "heading", text: "Reminders"},
        {
            kind: "paragraph",
            text: "The designer has no reminder setting. To remind someone, add an Action step with **Send a reminder**, which sends the primary recipient a notification and an email. It works for triggers that include a recipient, such as **Exchange: Acceptance Pending**. See [Step types](step-types).",
        },
        {kind: "heading", text: "Following up"},
        {
            kind: "paragraph",
            text: "Escalated and automatically decided steps appear in the run's timeline. See [Monitoring workflow activity](workflow-activity-monitoring).",
        },
    ],
};
