import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const workflowActivityArticle: HelpArticleDefinition = {
    id: "workflow-activity-monitoring",
    title: "Monitoring workflow activity",
    summary: "See every workflow run, filter by status, and open the step timeline of a run.",
    keywords: ["activity", "instances", "runs", "status", "in progress", "failed", "escalated", "timeline", "audit trail", "decisions"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["workflow-diagram-preview", "sla-and-escalations", "step-types", "workflow-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "The **Activity** sub-tab lists every workflow run for your organization's Exchanges, so you can see what is waiting and what has finished. Each run records who decided what and when, which makes it a useful audit trail.",
        },
        {kind: "heading", text: "Open the activity list"},
        {
            kind: "steps",
            items: [
                "Go to **Settings** > **Automation** > **Workflows**.",
                "Select the **Activity** sub-tab.",
                "Use **Filter by status** to narrow the list, and **Refresh** to reload it.",
                "Select a row to open the step timeline of that run.",
            ],
        },
        {
            kind: "paragraph",
            text: "Each row shows the workflow name, the Exchange, the current step and start date, and a status.",
        },
        {kind: "heading", text: "Run statuses"},
        {
            kind: "table",
            columns: ["Status", "Meaning"],
            rows: [
                ["**In Progress**", "At least one step is still waiting. The run follows the workflow as it was when it started, so later edits do not affect it."],
                ["**Completed**", "The run finished on its approval or true path."],
                ["**Rejected**", "A step was rejected, by an assignee or automatically, and the run stopped."],
                ["**Cancelled**", "The run was stopped before it finished, for example because the Exchange was cancelled or rescinded."],
                ["**Escalated**", "A missed deadline passed a step to its escalation targets. The run is still waiting. See [Deadlines and escalations](sla-and-escalations)."],
                ["**Failed**", "The run could not continue. The Exchange is left as it was for you to review, and the detail shows a short reason."],
            ],
        },
        {kind: "heading", text: "The step timeline"},
        {
            kind: "paragraph",
            text: "The timeline lists every step with its type and status: **Waiting**, **Completed**, **Rejected**, **Escalated**, or **Skipped**. A step waiting on the other side of an Exchange is marked as awaiting the counterparty. It also shows:",
        },
        {
            kind: "list",
            items: [
                "The assignees of the step.",
                "The deadline, if the step has one.",
                "Each decision on an Approval step: who decided, **Approved** or **Rejected**, when, and any reason given.",
                "When the step finished.",
            ],
        },
        {
            kind: "paragraph",
            text: "The current step is highlighted so you can see what is holding the run up.",
        },
        {kind: "heading", text: "From an Exchange"},
        {
            kind: "paragraph",
            text: "People who can use workflow automation can follow the same runs from the **Workflow** tab of an Exchange. See [Workflow diagrams](workflow-diagram-preview) for the **Timeline**, **Diagram**, and **Both** views.",
        },
    ],
};
