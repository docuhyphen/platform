import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const organizationAdministrationOverviewArticle: HelpArticleDefinition = {
    id: "organization-administration-overview",
    title: "Organization administration overview",
    summary: "Where organization settings live and which article covers each part.",
    keywords: ["administration", "organization settings", "admin", "organization admin", "settings", "manage organization"],
    audiences: ["organization-admin"],
    related: ["role-permission-matrix", "people-and-groups", "audit-workspace-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "Organization administration is where you run your organization in DocuHyphen: who belongs to it, what they can do, how they sign in, and who your organization trusts. Everything starts in **Settings**.",
        },
        {kind: "heading", text: "Where to find it"},
        {
            kind: "paragraph",
            text: "Open **Settings** and look in the **Organization** group. **Administration** sits beside **Billing** and **Audit**. Before your organization is registered, the entry reads **Register your org**. See [Registering your organization](registering-an-organization).",
        },
        {
            kind: "paragraph",
            text: "**Administration** is shown to people who can change organization policy, which means Owners and Admins. **Billing** is for people who manage billing, and **Audit** is for people who can review audit events. See [Roles and permissions](role-permission-matrix).",
        },
        {kind: "heading", text: "Tabs in Administration"},
        {
            kind: "table",
            columns: ["Tab", "What it is for", "Article"],
            rows: [
                ["Details", "Your organization's name, registration number, contact details, and preferences such as trust discovery and external sharing.", "[Registering your organization](registering-an-organization)"],
                ["People", "Add members, change roles, and deactivate people.", "[People and groups](people-and-groups)"],
                ["Groups/Teams", "Create groups and set each member's group role.", "[People and groups](people-and-groups)"],
                ["Trusted Organizations", "Request, accept, and manage trust with partner organizations.", "[Trusted Organizations](trusted-organizations-administration)"],
                ["Security", "Review and tighten session lengths.", "[Session policy](session-policy)"],
            ],
        },
        {kind: "heading", text: "More in this section"},
        {
            kind: "list",
            items: [
                "[Roles and permissions](role-permission-matrix): what each role can do.",
                "[Single sign-on setup](idp-setup-guide): prepare Microsoft Entra ID or Google.",
                "[Audit workspace](audit-workspace-overview): search events and request evidence exports.",
            ],
        },
    ],
};
