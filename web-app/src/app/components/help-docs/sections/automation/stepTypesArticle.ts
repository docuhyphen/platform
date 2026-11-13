import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const stepTypesArticle: HelpArticleDefinition = {
    id: "step-types",
    title: "Step types",
    summary: "What Approval, Notification, Condition, Action, and Wait for Counterparty Clearance steps do.",
    keywords: ["approval", "notification", "condition", "action", "quorum", "routing", "branch", "auto-accept", "revoke access", "send reminder", "webhook"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["building-a-workflow", "assignees-and-portability", "sla-and-escalations", "recipient-workflows"],
    blocks: [
        {
            kind: "paragraph",
            text: "Every step in a workflow has a type that decides what it does and how the workflow moves on. You choose the type in **Step Type** when you [build a workflow](building-a-workflow).",
        },
        {
            kind: "table",
            columns: ["Type", "What it does", "Waits for"],
            rows: [
                ["**Approval**", "Asks people to approve or reject.", "The approvals needed by its quorum."],
                ["**Notification**", "Sends a message to its assignees.", "Nothing. The workflow moves on."],
                ["**Condition**", "Checks a value and takes the true or false branch.", "Nothing. The workflow moves on."],
                ["**Action**", "Runs a built-in operation.", "Nothing. The workflow moves on."],
                ["**Wait for Counterparty Clearance**", "Pauses until the other side of the Exchange has finished its workflows.", "The other party's workflows."],
            ],
        },
        {kind: "heading", text: "Approval"},
        {
            kind: "list",
            items: [
                "**Assignees** are the people or groups asked to decide. See [Choosing assignees](assignees-and-portability).",
                "**Quorum** is **Any (first to approve)**, **All must approve**, or **N of M approvers**, where you enter how many approvals are needed.",
                "**SLA (minutes)** sets an optional deadline. See [Deadlines and escalations](sla-and-escalations).",
                "**On Approve** and **On Reject** choose the next step or **End workflow**.",
            ],
        },
        {kind: "heading", text: "Notification"},
        {
            kind: "paragraph",
            text: "A Notification step sends a message to its **Assignees** and moves on. Under **Message Template**, select **Select communication...** to use one of your communications, or leave it empty to send the default message. See [Using communications in workflows](communications-in-workflows).",
        },
        {kind: "heading", text: "Condition"},
        {
            kind: "paragraph",
            text: "A Condition step compares a field from the trigger with a value. Choose the field, an operator, and a value. The fields you can pick depend on the trigger. Text fields support **is equal to**, **is not equal to**, **contains**, and **starts with**. Number fields support equal, not equal, and the greater than and less than comparisons. Choice, yes or no, user, and group fields support equal and not equal. Then set **If condition is true** and **If condition is false**.",
        },
        {kind: "heading", text: "Action"},
        {
            kind: "paragraph",
            text: "An Action step runs one operation chosen under **Action**. It needs no assignees.",
        },
        {
            kind: "table",
            columns: ["Action", "What it does"],
            rows: [
                ["**Auto-accept the Exchange**", "Makes the Exchange Active without waiting for a decision."],
                ["**Send a reminder**", "Sends the primary recipient a reminder by notification and email."],
                ["**Revoke access**", "Removes everyone's access to the Exchange."],
            ],
        },
        {
            kind: "paragraph",
            text: "A workflow can also contain a step that sends the event to an external system. You cannot add one in the designer, but it appears in diagrams as its own node. See [Workflow diagrams](workflow-diagram-preview).",
        },
        {kind: "heading", text: "Wait for Counterparty Clearance"},
        {
            kind: "paragraph",
            text: "This step pauses the workflow until all workflows on the other party's side of the Exchange have completed, then continues at **When unblocked**. While it waits, the step shows as waiting for the counterparty. See [Recipient-side workflows](recipient-workflows).",
        },
        {kind: "heading", text: "Routing"},
        {
            kind: "paragraph",
            text: "Steps run in the order listed unless an outcome sends the workflow to another step. Each outcome offers **End workflow** or **Go to step** with a number. A Condition step branches by sending its true and false outcomes to different steps.",
        },
    ],
};
