import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const recipientWorkflowsArticle: HelpArticleDefinition = {
    id: "recipient-workflows",
    title: "Recipient-side workflows",
    summary: "Run your own approvals when your organization receives an Exchange, and coordinate with the sender's side.",
    keywords: ["recipient", "received", "counterparty", "clearance", "internal approval", "other organization", "privacy", "wait"],
    audiences: ["organization-admin"],
    plans: ["Business"],
    group: "Workflows",
    related: ["trigger-events", "step-types", "workflow-diagram-preview", "building-a-workflow"],
    blocks: [
        {
            kind: "paragraph",
            text: "When your organization receives an Exchange, you can run your own internal approvals or notifications before it goes ahead. The organization that sent it does not see them.",
        },
        {kind: "heading", text: "Set one up"},
        {
            kind: "steps",
            items: [
                "Go to **Settings** > **Automation** > **Workflows** and select **Organization**.",
                "Select **Create Workflow**.",
                "In **Trigger event**, choose one of the recipient triggers below.",
                "Add steps, turn on **Active**, and save. See [Building a workflow](building-a-workflow).",
            ],
        },
        {
            kind: "table",
            columns: ["Trigger", "When it runs in your organization"],
            rows: [
                ["**Exchange: Received**", "An Exchange was sent to you and is waiting for acceptance."],
                ["**Exchange: Received Activated**", "An Exchange you are part of becomes Active."],
                ["**Exchange: Received Ending**", "An Exchange you are part of is being ended."],
            ],
        },
        {
            kind: "paragraph",
            text: "These triggers also give you the recipient organization as a field. See [Exchange trigger events](trigger-events).",
        },
        {kind: "heading", text: "Privacy between organizations"},
        {
            kind: "paragraph",
            text: "On the **Workflow** tab of an Exchange you see only your own organization's workflows. You cannot see the other side's steps, assignees, or decisions, and they cannot see yours. Both **Timeline** and **Diagram** show only your own. See [Workflow diagrams](workflow-diagram-preview).",
        },
        {kind: "heading", text: "Internal Clearance Status"},
        {
            kind: "paragraph",
            text: "When either side has workflows, the **Workflow** tab shows an **Internal Clearance Status** card with one badge for **My Organization** and one for each **Counterparty**. A badge is the only thing the other side can see about your workflows.",
        },
        {
            kind: "table",
            columns: ["Badge", "Meaning"],
            rows: [
                ["**Running**", "At least one workflow is still in progress."],
                ["**Cleared**", "All workflows have finished successfully."],
                ["**Blocked**", "At least one workflow was rejected or cancelled."],
            ],
        },
        {
            kind: "paragraph",
            text: "A side with no workflows shows no badge.",
        },
        {kind: "heading", text: "Waiting for the other side"},
        {
            kind: "paragraph",
            text: "Add a **Wait for Counterparty Clearance** step when your workflow should pause until the other side has finished its own. The step shows as waiting for the counterparty and continues by itself when they are done. See [Step types](step-types).",
        },
    ],
};
