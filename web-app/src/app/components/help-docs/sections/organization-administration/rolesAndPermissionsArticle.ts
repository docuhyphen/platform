import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const rolesAndPermissionsArticle: HelpArticleDefinition = {
    id: "role-permission-matrix",
    title: "Roles and permissions",
    summary: "What each organization role can do, how group, Exchange, and app roles differ, and how to assign access with least privilege.",
    keywords: ["roles", "permissions", "least privilege", "owner", "admin", "auditor", "billing admin", "user manager", "guest", "app admin", "access"],
    audiences: ["organization-admin"],
    related: ["people-and-groups", "manage-access", "organization-administration-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "DocuHyphen has four kinds of roles: organization roles, group roles, Exchange roles, and app roles. Each applies only in its own place, and holding one never grants another. Use this article to decide what to assign.",
        },
        {kind: "heading", text: "Organization roles"},
        {
            kind: "paragraph",
            text: "Organization roles are set on **People** in **Settings** > **Organization** > **Administration**. The app labels them Organization Owner, Organization Admin, Billing Admin, User Manager, Organization Auditor, Organization Member, and Organization Guest.",
        },
        {
            kind: "table",
            columns: ["Capability", "Owner", "Admin", "Billing Admin", "User Manager", "Auditor", "Member", "Guest"],
            rows: [
                ["Change organization settings and policy", "Yes", "Yes", "No", "No", "No", "No", "No"],
                ["Manage people", "Yes", "Yes", "No", "Yes", "No", "No", "No"],
                ["Manage billing", "Yes", "No", "Yes", "No", "No", "No", "No"],
                ["See groups", "Yes", "Yes", "No", "Yes", "No", "Yes", "No"],
                ["Create, edit, and delete groups", "Yes", "Yes", "No", "No", "No", "No", "No"],
                ["Start Exchanges", "Yes", "Yes", "No", "No", "No", "Yes", "No"],
                ["Use shared blueprints, workflows, documents, and fields", "Yes", "Yes", "No", "No", "No", "Yes", "No"],
                ["Create and manage shared content", "Yes", "Yes", "No", "No", "No", "No", "No"],
                ["Manage Trusted Organizations", "Yes", "Yes", "No", "No", "No", "No", "No"],
                ["Review audit events and request exports", "Yes", "Yes", "No", "No", "Yes", "No", "No"],
                ["Approve audit exports and verify integrity", "Yes", "Yes", "No", "No", "No", "No", "No"],
                ["Information Request operations queue", "Yes", "Yes", "No", "No", "No", "No", "No"],
                ["Privacy requests", "Yes", "Yes", "No", "No", "No", "No", "No"],
            ],
        },
        {
            kind: "note",
            text: "A feature also needs your organization's plan to include it. An organization role never opens an Exchange or a single Information Request on its own. Exchange owners and request decision makers do that.",
        },
        {kind: "heading", text: "Roles are additive"},
        {
            kind: "paragraph",
            text: "A person can hold several organization roles. Adding a role never removes another, so a person who is both User Manager and Auditor can do both jobs.",
        },
        {kind: "heading", text: "Group roles"},
        {
            kind: "paragraph",
            text: "Each group member is an Owner, Manager, Member, or Observer of that group. Owners can change the group, its members, and delete it. Managers can change the group and its members. Members and Observers can see the group. See [People and groups](people-and-groups).",
        },
        {kind: "heading", text: "Exchange roles"},
        {
            kind: "paragraph",
            text: "On one Exchange a person is an Owner, Editor, Reviewer, Signer, Viewer, Commenter, or Participant. These decide what the person can do in that Exchange only. See [Managing access and permissions](manage-access).",
        },
        {kind: "heading", text: "App roles"},
        {
            kind: "paragraph",
            text: "App roles apply to the whole DocuHyphen platform. The App Admin role grants no organization access: an App Admin needs an organization role to administer an organization.",
        },
        {kind: "heading", text: "Scope rules"},
        {
            kind: "list",
            items: [
                "An organization role does not give access to any Exchange.",
                "A group role applies only to that group.",
                "An Owner of a group is not an Owner of an Exchange, even though the label is the same.",
                "An Exchange role applies only to that Exchange and its documents.",
            ],
        },
        {kind: "heading", text: "Best practices"},
        {
            kind: "list",
            items: [
                "Give each person the smallest role that does their job.",
                "Use Billing Admin, User Manager, and Auditor for people who need only that one area.",
                "Do not make someone an Admin just to handle routine Exchange work.",
                "Review roles regularly and deactivate people who leave.",
            ],
        },
    ],
};
