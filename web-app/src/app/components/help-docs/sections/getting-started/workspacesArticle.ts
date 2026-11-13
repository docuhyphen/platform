import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const workspacesArticle: HelpArticleDefinition = {
    id: "workspaces",
    title: "Personal and organization workspaces",
    summary: "Switch between working as yourself and working inside an organization, and what the choice changes.",
    keywords: ["switch organization", "account menu", "personal workspace", "change organization", "multiple organizations", "context"],
    audiences: ["everyone"],
    related: ["key-concepts", "plans-and-allowances", "faq", "organization-administration-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "Your workspace is the account you are working as: your own **Personal workspace**, or an organization you belong to. You choose it from the account menu, and everything you start and see follows the choice.",
        },
        {kind: "heading", text: "Choose a workspace"},
        {
            kind: "steps",
            items: [
                "Open the account menu at the top of the app, where your name and email are shown.",
                "Select **Personal workspace** or the name of an organization.",
                "The app opens the **Requests** tab on the Exchanges screen in the workspace you chose.",
            ],
        },
        {
            kind: "paragraph",
            text: "The workspace you are in is dimmed in the list. If you belong to no organization, only **Personal workspace** is listed.",
        },
        {kind: "heading", text: "What the workspace changes"},
        {
            kind: "list",
            items: [
                "New Exchanges and Information Requests are owned by the selected workspace.",
                "Organization content, such as organization blueprints, templates, and workflows, is available only while you are in that organization.",
                "The **Settings** menu changes. The **Organization** group and organization-wide tabs appear when you are in an organization, and **Billing** moves under it. See [Billing and trials](billing).",
                "The plan of the workspace decides which features you can use. See [Plans and allowances](plans-and-allowances).",
            ],
        },
        {
            kind: "paragraph",
            text: "DocuHyphen remembers your choice on this device and opens in the same workspace until you sign out.",
        },
        {
            kind: "note",
            text: "If a feature you expect is missing, check which workspace you are in. See [Troubleshooting and FAQ](faq).",
        },
    ],
};
