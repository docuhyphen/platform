import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const platformAdministrationOverviewArticle: HelpArticleDefinition = {
    id: "platform-administration-overview",
    title: "Platform Administration overview",
    summary: "The App Admin workspace for managing organizations, subscriptions, trials, shared content, and App Administrators.",
    keywords: ["app admin", "platform", "administrator", "global admin", "grant admin", "revoke admin", "super admin"],
    audiences: ["app-admin"],
    related: ["platform-organizations-and-subscriptions", "platform-trials", "platform-content", "platform-audit"],
    blocks: [
        {
            kind: "paragraph",
            text: "Platform Administration is the workspace where App Admins look after DocuHyphen itself: customer accounts, subscriptions, trials, and the content every workspace can use. It is separate from an organization's **Administration** settings.",
        },
        {kind: "heading", text: "Open it"},
        {
            kind: "paragraph",
            text: "Select **Platform Administration** in the top bar. The button appears only for people who hold the App Admin role. You do not need to belong to an organization to use it.",
        },
        {kind: "heading", text: "Sections"},
        {
            kind: "table",
            columns: ["Section", "Use it to", "Article"],
            rows: [
                ["Organizations", "Search organization accounts and edit their status, seats, and features.", "[Organizations and subscriptions](platform-organizations-and-subscriptions)"],
                ["User subscriptions", "Correct an individual's plan and feature access.", "[Organizations and subscriptions](platform-organizations-and-subscriptions)"],
                ["Trial requests", "Decide trial requests and manage trials.", "[Trial requests and trials](platform-trials)"],
                ["Platform content", "Manage content shared with every workspace.", "[Platform content](platform-content)"],
                ["App administrators", "Grant and revoke the App Admin role.", "This article"],
            ],
        },
        {
            kind: "paragraph",
            text: "Platform-level audit events are in **Platform Audit**, the button beside **Platform Administration**. See [Platform audit](platform-audit).",
        },
        {kind: "heading", text: "App administrators"},
        {
            kind: "paragraph",
            text: "The **App administrators** section lists each administrator with **Name**, **Email**, and **Granted At**.",
        },
        {
            kind: "steps",
            items: [
                "Select **Add admin**.",
                "Search with **Search users by name or email**, entering at least two characters, and select each person.",
                "Confirm to grant the role. To remove someone, select **Revoke** on their row.",
            ],
        },
        {
            kind: "list",
            items: [
                "You cannot revoke your own assignment.",
                "The last remaining App Administrator cannot be revoked.",
                "Grants and revocations are recorded in Platform Audit.",
            ],
        },
        {kind: "heading", text: "Organization boundaries"},
        {
            kind: "paragraph",
            text: "The App Admin role gives no access inside any organization: not its people, groups, Exchanges, documents, workflows, or audit evidence. To work inside an organization you need a role in that organization.",
        },
    ],
};
