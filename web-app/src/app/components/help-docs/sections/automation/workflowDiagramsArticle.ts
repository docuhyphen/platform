import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const workflowDiagramsArticle: HelpArticleDefinition = {
    id: "workflow-diagram-preview",
    title: "Workflow diagrams",
    summary: "Read the workflow diagram in the designer and on an Exchange, including node states and view options.",
    keywords: ["diagram", "flowchart", "preview", "timeline", "node", "legend", "full screen", "traversed route", "webhook"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["workflow-activity-monitoring", "building-a-workflow", "step-types", "workflow-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "A workflow diagram draws a workflow as a map of its steps. You see it in two places: in the designer while you build a workflow, and on an Exchange to follow a workflow that is running. Diagrams are read only. You can pan, zoom, and drag a node to see it better, but nothing you do there changes the workflow.",
        },
        {kind: "heading", text: "In the designer"},
        {
            kind: "paragraph",
            text: "The diagram updates as you edit, including changes you have not saved. Use the view menu at the top to choose **Form**, **Diagram**, or **Both**. A summary line above the diagram says whether the workflow always runs or only when conditions match. See [Limiting when a workflow runs](workflow-applicability).",
        },
        {kind: "heading", text: "On an Exchange"},
        {
            kind: "steps",
            items: [
                "Open an Exchange and select the **Workflow** tab.",
                "Use the view menu at the top right to choose **Timeline**, **Diagram**, or **Both**. The choice applies to every workflow on the tab.",
            ],
        },
        {
            kind: "paragraph",
            text: "**Timeline** is the default and gives the full record of each step. **Both** shows the details and the diagram side by side on wide screens and stacked on narrow ones. See [Monitoring workflow activity](workflow-activity-monitoring).",
        },
        {kind: "heading", text: "Diagram controls"},
        {
            kind: "list",
            items: [
                "**Fit to window** brings the whole workflow back into view.",
                "**Enlarge** and **Full screen** give you more room, and each changes to an exit control while it is on.",
                "**Display horizontally** and **Display vertically** change the direction of the layout.",
            ],
        },
        {kind: "heading", text: "Reading the diagram"},
        {
            kind: "list",
            items: [
                "Start and End mark where the workflow begins and finishes.",
                "Each step is a node named after its type.",
                "A step that sends the event to an external system appears as its own **Webhook** node.",
                "Connectors are labeled **Approve**, **Reject**, **True**, **False**, or **Continue**. Plain connectors have no label.",
                "A legend under the diagram explains the colors.",
            ],
        },
        {kind: "heading", text: "Node states on an Exchange"},
        {
            kind: "paragraph",
            text: "On an Exchange, each node shows how far the workflow has come: **Not reached**, **In progress**, **Waiting for counterparty**, **Completed**, **Skipped**, **Rejected**, **Escalated**, **Cancelled**, **Failed**, **Paused**, or **Unknown status**. The connector the workflow actually took is emphasized and the others are dimmed. The diagram always shows the workflow as it was when the run started, so later edits do not change it.",
        },
        {kind: "heading", text: "Notices"},
        {
            kind: "list",
            items: [
                "The diagram warns about an outcome that points to a missing step, a step that cannot be reached, or a branch that never reaches the end. These warnings do not stop you from saving, although saving checks the rules in [Building a workflow](building-a-workflow).",
                "A very large workflow shows a notice suggesting the Timeline. The diagram still appears.",
                "If a diagram cannot be drawn, select **View timeline** to read that workflow as a timeline.",
            ],
        },
    ],
};
