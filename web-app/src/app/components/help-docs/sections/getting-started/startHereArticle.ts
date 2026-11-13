import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const startHereArticle: HelpArticleDefinition = {
    id: "help-starter-guide",
    title: "Start here",
    summary: "What DocuHyphen is, how an Exchange moves through its statuses, and a reading path for your role.",
    keywords: ["welcome", "getting started", "introduction", "reading order", "new user", "onboarding", "overview"],
    audiences: ["everyone"],
    related: ["key-concepts", "exchange-lifecycle", "using-help"],
    blocks: [
        {
            kind: "paragraph",
            text: "DocuHyphen helps you share documents and collect information with the people you work with. All of it happens in an **Exchange**: a named set of documents that you send to a recipient, who then works on it with you until it ends.",
        },
        {
            kind: "paragraph",
            text: "Every Exchange moves through the same statuses. It is **Pending** while it waits for the recipient to accept, **Active** while everyone works on it, and **Ended** once it is complete. A recipient can reject a Pending Exchange, and its owner can rescind it. See [Exchange lifecycle](exchange-lifecycle).",
        },
        {kind: "heading", text: "New to DocuHyphen"},
        {
            kind: "steps",
            items: [
                "[Key concepts](key-concepts): the words used across the app.",
                "[Exchange lifecycle](exchange-lifecycle): how an Exchange moves from Pending to Ended.",
                "[Starting an Exchange](starting-an-exchange): send your first Exchange.",
                "[Working with Exchange documents](exchange-document-cards): upload, preview, and download files.",
                "[Managing access and permissions](manage-access): decide who can do what.",
            ],
        },
        {kind: "heading", text: "Someone sent you something"},
        {
            kind: "steps",
            items: [
                "[Responding to an Exchange](responding-to-an-exchange): accept or decline, with or without an account.",
                "[Opening a request from an access link](request-access): verify the link you were sent.",
                "[Answering and submitting](request-submission): complete an Information Request.",
                "[Providing files](request-evidence): upload the documents a request asks for.",
            ],
        },
        {kind: "heading", text: "Setting up repeatable work"},
        {
            kind: "steps",
            items: [
                "[Reusable content overview](reusable-content-overview): what to save once and reuse.",
                "[Document Library](document-library-overview): keep standard documents in one place.",
                "[Blueprints overview](blueprint-overview): start every similar Exchange the same way.",
                "[Variables and sequences overview](variables-overview): fill in names, dates, and numbers automatically.",
                "[Building a template](request-templates): ask for the same information every time.",
            ],
        },
        {kind: "heading", text: "Administering an organization"},
        {
            kind: "steps",
            items: [
                "[Registering your organization](registering-an-organization): set up your organization account.",
                "[People and groups](people-and-groups): manage members and teams.",
                "[Roles and permissions](role-permission-matrix): give each person only the access they need.",
                "[Single sign-on setup](idp-setup-guide): let members sign in with your identity provider.",
                "[Trusted Organizations](trusted-organizations-administration): work with partner organizations.",
                "[Workflow overview](workflow-overview): add approvals and automation to Exchanges.",
                "[Audit workspace](audit-workspace-overview): review what happened and export evidence.",
            ],
        },
        {
            kind: "paragraph",
            text: "App Admins also see a **Platform administration** section in Contents.",
        },
        {
            kind: "paragraph",
            text: "Also useful: [Personal and organization workspaces](workspaces), [Plans and allowances](plans-and-allowances), and [Troubleshooting and FAQ](faq).",
        },
        {kind: "heading", text: "Using this panel"},
        {
            kind: "list",
            items: [
                "Press **F1** to open or close Help. On some Mac keyboards, press **Fn** + **F1**. You can also select **Help** in the account menu.",
                "Help opens on the article for the screen you are on, when there is one.",
                "Select **Contents** to browse every section, or search titles and article text.",
                "Use **Back** and **Forward** to return to articles you opened from links.",
            ],
        },
        {
            kind: "paragraph",
            text: "See [Using Help and keyboard shortcuts](using-help) for everything the panel can do.",
        },
    ],
};
