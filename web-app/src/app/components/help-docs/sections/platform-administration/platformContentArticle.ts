import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const platformContentArticle: HelpArticleDefinition = {
    id: "platform-content",
    title: "Platform content",
    summary: "Create the workflow templates, blueprints, communications, documents, fields, and schemas that every workspace can use.",
    keywords: ["platform templates", "shared content", "publish", "activate", "catalog", "standard content", "information request templates"],
    audiences: ["app-admin"],
    related: ["platform-administration-overview", "platform-templates", "blueprint-platform", "fields-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "**Platform Content** is where App Admins author the content that DocuHyphen offers to every workspace. People find it alongside their own content and can copy it into their personal or organization workspace.",
        },
        {kind: "heading", text: "What you manage"},
        {
            kind: "paragraph",
            text: "Open **Platform Administration** > **Platform Content**. A tab for each kind of content opens its own manager.",
        },
        {
            kind: "table",
            columns: ["Tab", "Content", "Learn more"],
            rows: [
                ["Workflows", "Workflow templates that people can copy and customize.", "[Workflow templates](platform-templates)"],
                ["Blueprints", "Blueprints for starting an Exchange.", "[Platform blueprints](blueprint-platform)"],
                ["Communications", "Message templates used in workflows.", "[Communications overview](communications-overview)"],
                ["Documents", "Standard documents in the Document Library.", "[Document Library](document-library-overview)"],
                ["Fields", "Fields and the schemas that group them.", "[Fields and schemas](fields-overview)"],
            ],
        },
        {kind: "heading", text: "Publish and activate"},
        {
            kind: "paragraph",
            text: "New content starts as a **Draft**. Select **Publish** to make it available for people to find and use, and **Unpublish** to take it back. Select **Activate** or **Deactivate** to turn an item on or off without deleting it. Only content that is published and active is offered to workspaces.",
        },
        {
            kind: "note",
            text: "These managers show only platform content. They do not open any organization's or person's own content.",
        },
        {kind: "heading", text: "Information Request templates"},
        {
            kind: "paragraph",
            text: "Platform Information Request templates are not in **Platform Content**. Author them in **Settings** > **Content** > **Information Requests** on the **Platform** tab. That tab appears only while the workspace you have selected has a plan that includes Information Requests, so select such a workspace first.",
        },
    ],
};
