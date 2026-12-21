import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const registeringAnOrganizationArticle: HelpArticleDefinition = {
    id: "registering-an-organization",
    title: "Registering your organization",
    summary: "Register an organization from Settings, wait for review, and see what becomes available after approval.",
    keywords: ["register", "sign up organization", "company", "onboarding", "review", "pending verification", "new organization"],
    audiences: ["organization-admin"],
    related: ["organization-administration-overview", "people-and-groups", "workspaces"],
    blocks: [
        {
            kind: "paragraph",
            text: "Registering creates your organization in DocuHyphen so that you can add members, set policies, and share Exchanges as an organization.",
        },
        {kind: "heading", text: "Register"},
        {
            kind: "paragraph",
            text: "The **Register your org** entry appears in **Settings** > **Organization** only while you do not belong to an organization. Once you belong to one, the same entry reads **Administration**.",
        },
        {
            kind: "steps",
            items: [
                "Open **Settings** and select **Register your org** in the **Organization** group.",
                "Enter **Your organization name** and **Registration number**. Both are required.",
                "Optionally enter a **Phone number**.",
                "Enter an **Email** for the organization, or select **Use my account sign in email** to reuse your own.",
                "Select **Register**.",
            ],
        },
        {kind: "heading", text: "Review"},
        {
            kind: "paragraph",
            text: "After you register, **Administration** shows **Organization Pending Verification** with your organization name and registration number. DocuHyphen verifies your details and sends a confirmation email when the review is complete. You can come back to this page at any time to check the status.",
        },
        {kind: "heading", text: "After approval"},
        {
            kind: "paragraph",
            text: "**Administration** shows your organization's name, registration number, contact details, and preferences instead of the pending message. From here you can add people, create groups, and set the policies in [Organization administration overview](organization-administration-overview).",
        },
        {
            kind: "list",
            items: [
                "Add and manage members in [People and groups](people-and-groups).",
                "Give each person the right access in [Roles and permissions](role-permission-matrix).",
                "Switch between your personal and organization workspaces as described in [Personal and organization workspaces](workspaces).",
            ],
        },
    ],
};
