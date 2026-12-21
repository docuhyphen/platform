import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const communicationsOverviewArticle: HelpArticleDefinition = {
    id: "communications-overview",
    title: "Communications overview",
    summary: "What communications are, who can use each kind, and how tokens, drafts, and active status work.",
    keywords: ["message", "email", "notification", "subject", "body", "markdown", "template", "tokens", "published", "draft"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Communications",
    related: ["managing-communications", "communications-in-workflows", "using-variable-tokens", "workflow-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "A communication is a reusable message with a subject and a body. Attach one to a Notification step of a [workflow](workflow-overview) and it is sent to the step's assignees by email and as an in-app notification, in place of the generic default message.",
        },
        {
            kind: "paragraph",
            text: "Find communications under **Settings** > **Automation** > **Communications**. To learn how to create them, see [Managing communications](managing-communications). To use one, see [Using communications in workflows](communications-in-workflows).",
        },
        {kind: "heading", text: "Three kinds"},
        {
            kind: "table",
            columns: ["Tab", "Who sees it", "Who manages it"],
            rows: [
                ["**My communications**", "Only you. They cannot be published.", "You."],
                ["**Organization**", "Organization admins see all of them. Other members see only published ones.", "Organization admins."],
                ["**Platform**", "Everyone with workflow access.", "App Admins. You can duplicate one to get a copy you can edit."],
            ],
        },
        {kind: "heading", text: "Tokens"},
        {
            kind: "paragraph",
            text: "The subject and body can contain tokens such as `{{exchangeName}}`. They are replaced with real values when the message is sent. Type `{{` in either field to pick a variable, or select one from **Available tokens**. See [Using variable tokens](using-variable-tokens).",
        },
        {kind: "heading", text: "Published and active"},
        {
            kind: "list",
            items: [
                "An organization communication starts as a draft. Members can use it only after an organization admin selects **Publish**.",
                "Every communication can be turned off with **Deactivate**. An inactive communication is never sent and is not offered when you build a workflow.",
                "If the communication a step uses is inactive or deleted, the step sends the default message instead.",
            ],
        },
        {
            kind: "note",
            text: "If your organization's plan stops including workflow automation, existing communications stay visible and can be previewed, but you cannot create, change, publish, or delete organization communications. See [Plans and allowances](plans-and-allowances).",
        },
    ],
};
