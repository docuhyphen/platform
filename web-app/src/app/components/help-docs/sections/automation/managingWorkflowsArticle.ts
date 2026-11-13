import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const managingWorkflowsArticle: HelpArticleDefinition = {
    id: "managing-workflows",
    title: "Editing, duplicating, and deleting workflows",
    summary: "Turn a workflow on or off, change it, make a copy, publish it to members, or delete it.",
    keywords: ["activate", "deactivate", "publish", "unpublish", "clone", "copy", "edit workflow", "remove workflow", "pause"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["building-a-workflow", "assignees-and-portability", "platform-templates", "workflow-activity-monitoring"],
    blocks: [
        {
            kind: "paragraph",
            text: "Every workflow in **Settings** > **Automation** > **Workflows** has a **More actions** menu with **Edit**, **Activate** or **Deactivate**, **Duplicate**, and **Delete**. Workflows in **Organization** also have **Publish** or **Unpublish**. Cards show whether a workflow is **Published** or **Draft**.",
        },
        {kind: "heading", text: "Who can change what"},
        {
            kind: "list",
            items: [
                "You manage the workflows in **My Workflows**.",
                "Organization admins manage the workflows in **Organization**. Other members can view the published ones and duplicate them.",
                "The workflows in **Platform** are templates you can only copy. See [Workflow templates](platform-templates).",
            ],
        },
        {kind: "heading", text: "Turn a workflow on or off"},
        {
            kind: "paragraph",
            text: "Only active workflows start when their trigger happens. Select **Deactivate** in the menu, or turn off **Active** in the **Workflow configuration** card, to pause a workflow without deleting it. Select **Activate** to turn it back on. Runs that are already in progress are not affected.",
        },
        {kind: "heading", text: "Publish a workflow to members"},
        {
            kind: "paragraph",
            text: "In **Organization**, members see a workflow only after an organization admin selects **Publish**. Publishing does not make a workflow run. It still needs **Active** turned on. Select **Unpublish** to hide it from members again.",
        },
        {kind: "heading", text: "Edit a workflow"},
        {
            kind: "paragraph",
            text: "Select **Edit** to reopen the workflow in the designer. See [Building a workflow](building-a-workflow). A workflow cannot be edited while it still has runs in progress. The message names the Exchanges involved, so you can finish or cancel those runs and try again. See [Monitoring workflow activity](workflow-activity-monitoring).",
        },
        {kind: "heading", text: "Duplicate a workflow"},
        {
            kind: "steps",
            items: [
                "Open the **More actions** menu of a workflow and select **Duplicate**.",
                "Change the **Name** if you want. It starts as the original name followed by (copy).",
                "Select **Clone**. The copy appears in **My Workflows** and starts inactive.",
            ],
        },
        {
            kind: "note",
            text: "A **Specific User** assignee is replaced in the copy by the **Organization Admin** role of the copy owner's organization. Check each step's assignees before you activate the copy. See [Choosing assignees](assignees-and-portability).",
        },
        {kind: "heading", text: "Delete a workflow"},
        {
            kind: "paragraph",
            text: "Select **Delete**, confirm with **Yes, Delete**, and wait for the short countdown to finish. Select **Cancel** during the countdown to stop. A workflow with runs in progress cannot be deleted. Finished runs stay in the activity history.",
        },
    ],
};
