import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const workflowOverviewArticle: HelpArticleDefinition = {
    id: "workflow-overview",
    title: "Workflow overview",
    summary: "What workflows do, where they act in an Exchange, and who manages them.",
    keywords: ["automation", "approvals", "gates", "steps", "sign-off", "process", "rules", "business rules"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["trigger-events", "building-a-workflow", "step-types", "platform-templates"],
    blocks: [
        {
            kind: "paragraph",
            text: "A workflow adds approvals, notifications, conditions, and automatic actions to the moments that matter in an Exchange or an Information Request. Use workflows when work needs a sign-off before it moves on, or when people should be told something without anyone remembering to do it.",
        },
        {
            kind: "paragraph",
            text: "Find workflows under **Settings** > **Automation** > **Workflows**. Plan availability is covered in [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Where workflows act"},
        {
            kind: "paragraph",
            text: "Each workflow starts from one trigger. Exchange triggers sit at the points where an Exchange changes status: when it is submitted and waits to be accepted (**Pending**), when it becomes **Active**, and when someone tries to end it (**Ended**). Other triggers react to a recipient clearing or a request moving along. See [Exchange trigger events](trigger-events), [Information Request trigger events](request-trigger-events), and [Recipient-side workflows](recipient-workflows).",
        },
        {kind: "heading", text: "Core concepts"},
        {
            kind: "list",
            items: [
                "**Workflow**: a reusable list of steps that starts from one trigger.",
                "**Run**: one execution of a workflow for one Exchange or request. It starts by itself when the trigger happens.",
                "**Step**: one stage in a run, such as an approval or a notification. See [Step types](step-types).",
                "**Assignee**: the person or group a step waits for. See [Choosing assignees](assignees-and-portability).",
            ],
        },
        {kind: "heading", text: "The three tabs"},
        {
            kind: "table",
            columns: ["Tab", "What it holds", "Who manages it"],
            rows: [
                ["**My workflows**", "Workflows that belong to you and run for your own Exchanges.", "You."],
                ["**Organization**", "Workflows for the whole organization. Members see only the ones an organization admin has published.", "Organization admins. Members can view published ones and duplicate them."],
                ["**Platform**", "Ready-made templates you can add to your own workflows.", "App Admins. See [Workflow templates](platform-templates)."],
            ],
        },
        {
            kind: "paragraph",
            text: "The **Activity** sub-tab shows every run and its progress. See [Monitoring workflow activity](workflow-activity-monitoring).",
        },
        {kind: "heading", text: "Learn how to"},
        {
            kind: "list",
            items: [
                "[Build a workflow](building-a-workflow) from the designer.",
                "[Edit, duplicate, or delete workflows](managing-workflows).",
                "[Set deadlines and escalations](sla-and-escalations) on steps.",
                "[Limit when a workflow runs](workflow-applicability) with conditions.",
                "[Read workflow diagrams](workflow-diagram-preview) in the designer and on an Exchange.",
                "Write reusable messages: read the [communications overview](communications-overview), then [manage communications](managing-communications).",
                "[Use communications in workflows](communications-in-workflows) to send your own messages.",
            ],
        },
        {kind: "heading", text: "If workflow automation stops being available"},
        {
            kind: "paragraph",
            text: "Existing workflows and their history stay readable. You cannot create or change workflows, and no new runs start. Runs already in progress carry on until they finish.",
        },
    ],
};
