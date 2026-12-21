import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const workflowTemplatesArticle: HelpArticleDefinition = {
    id: "platform-templates",
    title: "Workflow templates",
    summary: "Start from a ready-made workflow by adding a platform template to your own workflows.",
    keywords: ["template", "platform", "ready-made", "clone", "copy", "tags", "starter", "add to my workflows", "library"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["building-a-workflow", "assignees-and-portability", "managing-workflows", "workflow-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "Workflow templates are ready-made workflows from DocuHyphen for common processes. Use one to start quickly, then adjust it to the way your team works. They are listed under **Settings** > **Automation** > **Workflows** > **Platform**.",
        },
        {kind: "heading", text: "Find a template"},
        {
            kind: "steps",
            items: [
                "Go to **Settings** > **Automation** > **Workflows** and select **Platform**.",
                "Enter text in **Search workflows**, or use **Filter by tag** to narrow the list.",
                "Use **Sort order** to sort by **Newest first**, **Name (A-Z)**, or **Name (Z-A)**.",
                "Read the card. It shows the summary, the tags, and **Runs when** followed by the trigger.",
            ],
        },
        {kind: "heading", text: "Add a template to your workflows"},
        {
            kind: "steps",
            items: [
                "Select **Add to my workflows** on the template.",
                "Change the **Name** if you want and select **Clone**.",
                "Open **My workflows** to find your copy. It starts inactive.",
            ],
        },
        {
            kind: "paragraph",
            text: "The copy is yours. Changing it never affects the template or anyone else's copy.",
        },
        {kind: "heading", text: "What changes in the copy"},
        {
            kind: "list",
            items: [
                "It starts inactive, so nothing runs until you turn on **Active**.",
                "It belongs to **My workflows**, whoever you are.",
                "Any **Specific User** assignee is replaced by the **Organization Admin** role of your organization.",
            ],
        },
        {kind: "heading", text: "Make it yours"},
        {
            kind: "steps",
            items: [
                "In **My workflows**, select **Edit** on the copy.",
                "Check every assignee and replace the placeholders with the roles or groups you want. See [Choosing assignees](assignees-and-portability).",
                "Adjust deadlines and escalations to your response times. See [Deadlines and escalations](sla-and-escalations).",
                "Rename it, update the summary, and turn on **Active**.",
                "Select **Save workflow**.",
            ],
        },
        {
            kind: "paragraph",
            text: "To share your version with the rest of your organization, an organization admin can create or duplicate it in **Organization**. See [Editing, duplicating, and deleting workflows](managing-workflows).",
        },
        {kind: "heading", text: "Tags"},
        {
            kind: "paragraph",
            text: "Tags are free text. Add any tag to your own workflows in the **Workflow configuration** card, and use **Filter by tag** to find them later.",
        },
    ],
};
