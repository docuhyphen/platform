import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const faqArticle: HelpArticleDefinition = {
    id: "faq",
    title: "Troubleshooting and FAQ",
    summary: "Short answers to the questions people ask most, with links to the full articles.",
    keywords: ["problem", "not working", "missing", "cannot", "why", "error", "stuck", "help me", "questions", "troubleshoot"],
    audiences: ["everyone"],
    related: ["plans-and-allowances", "workspaces", "exchange-lifecycle", "key-concepts"],
    blocks: [
        {kind: "heading", text: "Why don't I see Blueprints, Document Library, Workflows, or Information Requests?"},
        {
            kind: "paragraph",
            text: "Two things decide this: your plan and your workspace. Free does not include Blueprints, Document Library, variables, or Information Requests. Workflows and communications need an organization on the Business plan. Organization content appears only while you are in that organization. Check the workspace in the account menu, then see [Plans and allowances](plans-and-allowances) and [Personal and organization workspaces](workspaces).",
        },
        {kind: "heading", text: "Why is my Exchange still Pending?"},
        {
            kind: "paragraph",
            text: "A Pending Exchange is waiting for its primary recipient to accept or reject it. Nothing else changes until they respond. If you sent it by mistake, you can rescind it. See [Exchange lifecycle](exchange-lifecycle) and [Ending or rescinding an Exchange](ending-and-rescinding).",
        },
        {kind: "heading", text: "Why can't I create a new Exchange?"},
        {
            kind: "paragraph",
            text: "Free allows 5 new Exchanges per calendar month and 3 open at once. Pending and Active Exchanges count as open. End or rescind one, or wait for the monthly reset. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Why can't I upload a document?"},
        {
            kind: "paragraph",
            text: "Upload buttons are turned off when your role on the Exchange does not allow uploads, or when the Exchange status does not allow them, for example after it has Ended. Ask the owner to review your access. See [Working with Exchange documents](exchange-document-cards) and [Managing access and permissions](manage-access).",
        },
        {kind: "heading", text: "I did not get the access code"},
        {
            kind: "paragraph",
            text: "Check your spam folder first. When you open a link to an Information Request, select **Send verification code** to get a new code sent to the address the request was sent to. At sign-in, select **Resend verification code**. See [Opening a request from an access link](request-access).",
        },
        {kind: "heading", text: "How do I switch organizations?"},
        {
            kind: "paragraph",
            text: "Open the account menu and select **Personal workspace** or the organization. See [Personal and organization workspaces](workspaces).",
        },
        {kind: "heading", text: "Why can't I end my Exchange?"},
        {
            kind: "paragraph",
            text: "An Exchange cannot end while an Information Request that must finish first is still open. The end dialog says how many are waiting. If the open requests do not have to finish first, the dialog offers **Cancel requests and end**. Only someone who can cancel every one of them can use it. See [Ending or rescinding an Exchange](ending-and-rescinding).",
        },
        {kind: "heading", text: "Where did my ended Exchange go?"},
        {
            kind: "paragraph",
            text: "Ended and Rescinded Exchanges move to the **Archive** tab on the Exchanges screen, where they are read-only. See [Finding your Exchanges](finding-exchanges).",
        },
        {kind: "heading", text: "Why can't I edit or delete a workflow?"},
        {
            kind: "paragraph",
            text: "A workflow cannot be edited or deleted while it is still in progress on one or more Exchanges. Wait for those runs to finish or cancel them, then try again. See [Editing, duplicating, and deleting workflows](managing-workflows).",
        },
        {kind: "heading", text: "Why can't I see the Fields tab?"},
        {
            kind: "paragraph",
            text: "Fields appear in Settings only for organization admins whose organization plan includes business fields. See [Fields and schemas](fields-overview).",
        },
        {kind: "heading", text: "Why can't I change something in Settings?"},
        {
            kind: "paragraph",
            text: "Organization settings need an organization role that allows them. See [Roles and permissions](role-permission-matrix).",
        },
        {kind: "heading", text: "I am asked to sign in again"},
        {
            kind: "paragraph",
            text: "Signing in again protects your account. If it happens often, check **Settings** > **Personal** > **Device sessions**. See [Device sessions](device-sessions).",
        },
    ],
};
