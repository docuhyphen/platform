import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestCreatingArticle: HelpArticleDefinition = {
    id: "request-creating",
    title: "Creating a request",
    summary: "Create an Information Request on an Exchange, name its parties, and see how blueprints create requests for you.",
    keywords: ["new request", "one-off", "decision maker", "reviewer", "attestor", "add party", "reassign", "expected documents"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    related: ["information-requests-overview", "request-issuing", "request-templates", "using-blueprints"],
    blocks: [
        {
            kind: "paragraph",
            text: "You create a request on its Exchange and manage it on its own page, where you name its parties, issue it, and follow it up. When a request cannot be changed, its page says why and hides the controls.",
        },
        {kind: "heading", text: "Create a request"},
        {
            kind: "steps",
            items: [
                "Open the Exchange and select its **Information Requests** tab.",
                "Select **New Information Request**.",
                "Choose **From a template**, **From a blueprint**, or **Write a one-off request**, then fill in what the dialog asks for.",
                "Leave **Must finish before the Exchange can end** selected if the Exchange should wait for the request. Clear it to let the Exchange end without waiting.",
                "Select **Create**. The new draft opens on its own page.",
            ],
        },
        {
            kind: "paragraph",
            text: "A template or blueprint request uses the published version it names. A one-off request opens the same editor as templates, and **Before creating** lists anything that would stop it from being created. A one-off request belongs to that request only and cannot be reused. To start from a platform template, copy it first in **Settings** > **Content** > **Information Requests**. Templates and blueprints are offered only while you work in the workspace that owns the Exchange.",
        },
        {kind: "heading", text: "Requests created by blueprints"},
        {
            kind: "paragraph",
            text: "When a blueprint names a template version, starting an Exchange from it creates that request for you as a draft, with the person who started the Exchange as its Decision Maker. If the request cannot be created, the Exchange does not start either. The request keeps the version it was created from, so changing the blueprint later affects only new requests.",
        },
        {
            kind: "paragraph",
            text: "The blueprint's participants become the request's parties, as long as your sharing settings allow each one:",
        },
        {
            kind: "table",
            columns: ["Exchange role", "Request role"],
            rows: [
                ["Reviewer", "Reviewer"],
                ["Signer", "Attestor"],
                ["Editor", "Preparer"],
                ["Owner", "Decision Maker"],
                ["Any other role", "Contributor"],
            ],
        },
        {
            kind: "paragraph",
            text: "The blueprint's documents become placeholders, and its field values become starting values rather than submitted answers. People who manage the request see the placeholders under **Expected documents**: each title, whether it is required or optional, any file type it is limited to, and the Document Library document it came from.",
        },
        {kind: "heading", text: "Parties"},
        {
            kind: "list",
            items: [
                "**Add party** names a role and its holder: a person by email, a person with an account, a group, or a trusted recipient. A Reviewer must be a person with an account or a group.",
                "**Reassign** hands a party's role to a person with an account, a group, or a trusted recipient. The previous holder loses access, including access links. What they already provided stays in the history. A Subject cannot be reassigned.",
                "**Remove** ends a party's access until the request finishes. What they provided stays in the history.",
                "A request needs a Decision Maker before it is issued. Select **Make me the Decision Maker** to name yourself.",
                "A holder can have one party in each role, but may hold several roles.",
            ],
        },
        {
            kind: "paragraph",
            text: "A request follows the same sharing settings as its Exchange. A person from another organization needs a trusted organization when one is required, a person added by email needs sharing with individuals to be allowed, and a group must be active. On an Exchange that requires sign-in, a person added by email must already have access to the Exchange and uses their account to open the request. See [Managing access and permissions](manage-access).",
        },
        {
            kind: "note",
            text: "A Subject can be named by a new identity or by a known one. Choosing a known Subject needs privacy management.",
        },
    ],
};
