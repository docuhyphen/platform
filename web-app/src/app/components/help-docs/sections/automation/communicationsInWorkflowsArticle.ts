import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const communicationsInWorkflowsArticle: HelpArticleDefinition = {
    id: "communications-in-workflows",
    title: "Using communications in workflows",
    summary: "Attach a communication to a Notification step and know when the default message is sent instead.",
    keywords: ["notification step", "message template", "attach communication", "default message", "fallback", "email", "picker"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Communications",
    related: ["communications-overview", "managing-communications", "step-types", "building-a-workflow"],
    blocks: [
        {
            kind: "paragraph",
            text: "A Notification step sends your own message when you attach a [communication](communications-overview) to it. The subject and body are filled in from the Exchange that started the workflow, and the result is sent to every person the step reaches, by email and as an in-app notification.",
        },
        {kind: "heading", text: "Attach a communication"},
        {
            kind: "steps",
            items: [
                "Open the workflow in the designer and open its **Steps** card. See [Building a workflow](building-a-workflow).",
                "Select the Notification step, or select **Add Step** and choose **Notification** as the **Step Type**.",
                "Under **Message Template**, select **Select communication...**.",
                "In **Select Communication**, choose **My Communications**, **Organization**, or **Platform**, search, and select the communication.",
                "Select **Select Communication**, add the **Assignees** to notify, and select **Save Workflow**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Select **Clear** next to the name to go back to the default message.",
        },
        {kind: "heading", text: "Which communications you can choose"},
        {
            kind: "paragraph",
            text: "The picker lists only active communications. For **Organization**, members see only the published ones. Draft communications appear after an organization admin publishes them. See [Managing communications](managing-communications).",
        },
        {kind: "heading", text: "When the default message is sent"},
        {
            kind: "paragraph",
            text: "The step sends the generic message, with the subject **Workflow Notification**, instead of yours when any of these is true:",
        },
        {
            kind: "list",
            items: [
                "No communication is attached to the step.",
                "The attached communication was deleted.",
                "The attached communication is inactive.",
                "A token in it could not be filled in.",
            ],
        },
        {
            kind: "paragraph",
            text: "The workflow does not fail in these cases. The step completes and the workflow moves on.",
        },
        {kind: "heading", text: "How tokens are filled in"},
        {
            kind: "paragraph",
            text: "Tokens are filled in from the Exchange that started the workflow, the person who started it, and their organization, together with your own variables. See [Using variable tokens](using-variable-tokens).",
        },
    ],
};
