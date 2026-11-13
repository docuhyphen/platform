import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const buildingAWorkflowArticle: HelpArticleDefinition = {
    id: "building-a-workflow",
    title: "Building a workflow",
    summary: "Create a workflow in the designer, add and connect steps, and save it.",
    keywords: ["create workflow", "designer", "new workflow", "add step", "save workflow", "validation", "approval chain"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["step-types", "assignees-and-portability", "managing-workflows", "workflow-diagram-preview"],
    blocks: [
        {
            kind: "paragraph",
            text: "The workflow designer is where you decide when a workflow runs, who it waits for, and what happens at each step. Anyone with workflow access can build one in **My Workflows**. Organization admins can also build them in **Organization**.",
        },
        {kind: "heading", text: "Before you start"},
        {
            kind: "list",
            items: [
                "Pick the [trigger](trigger-events) for the moment you want to control.",
                "Decide who approves or is notified. Choosing roles or groups is better than choosing named people. See [Choosing assignees](assignees-and-portability).",
            ],
        },
        {kind: "heading", text: "Create the workflow"},
        {
            kind: "steps",
            items: [
                "Go to **Settings** > **Automation** > **Workflows** and select **My Workflows** or **Organization**.",
                "Select **Create Workflow**. The designer shows three cards: **Workflow configuration**, **Applicability**, and **Steps**, next to a live diagram of the workflow.",
                "Open **Workflow configuration**. Enter a **Name** and a **Summary**, choose the trigger in the **Trigger event** list, add optional **Tags**, and leave **Active** on if the workflow should start as soon as it is saved.",
                "Optional: open **Applicability** to run the workflow only for certain Exchanges. See [Limiting when a workflow runs](workflow-applicability).",
                "Open **Steps** and select **Add Step**. Open the new step, enter a **Step Name**, and choose a **Step Type**. See [Step types](step-types).",
                "Fill in the fields the step type shows, such as **Assignees**, **Quorum**, or the **Condition**. Add a deadline with **SLA (minutes)** if you need one. See [Deadlines and escalations](sla-and-escalations).",
                "Set where the step leads next. Each outcome, such as **On Approve** or **If condition is true**, offers **End workflow** or **Go to step** followed by a number.",
                "Repeat for every step, then select **Save Workflow**.",
                "Review the summary and warnings in **Review & Save Workflow**, then select **Confirm & Save**. You may be asked to verify your identity with a code first.",
            ],
        },
        {
            kind: "paragraph",
            text: "Each outcome also has a second list, **No event emitted**. Choose a trigger there if that outcome should start another workflow.",
        },
        {kind: "heading", text: "Deleting a step"},
        {
            kind: "paragraph",
            text: "Deleting a step lists every step that leads to it. Confirm with **Delete and rewrite routes** and those outcomes are changed to **End workflow**. Later steps are renumbered for you.",
        },
        {kind: "heading", text: "What a workflow must have to be saved"},
        {
            kind: "list",
            items: [
                "At least one step.",
                "No step that leads to itself, and no loop back to an earlier step.",
                "A route from every step to the end of the workflow, and no step that can never be reached.",
                "An Approval step with at least one assignee, and a quorum no higher than the number of assignees.",
                "A deadline on any Approval step that escalates, and people to escalate to.",
                "Both branches on every Condition step, and a valid condition.",
                "An action chosen on every Action step.",
                "Active communications only, from within the workflow's own scope.",
            ],
        },
        {
            kind: "paragraph",
            text: "If something is missing, the message names the step. The list of steps also flags any outcome that points to a step that no longer exists.",
        },
        {
            kind: "note",
            text: "Naming specific people as assignees works, but the workflow will not carry over cleanly when someone else duplicates it. See [Choosing assignees](assignees-and-portability).",
        },
    ],
};
