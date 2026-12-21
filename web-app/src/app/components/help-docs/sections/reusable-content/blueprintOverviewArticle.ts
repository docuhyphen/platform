import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const blueprintOverviewArticle: HelpArticleDefinition = {
    id: "blueprint-overview",
    title: "Blueprints overview",
    summary: "A blueprint saves an Exchange setup so you can start similar Exchanges in one step.",
    keywords: ["blueprint", "preset", "saved setup", "recurring", "reuse", "template", "defaults", "scopes"],
    audiences: ["everyone"],
    related: ["using-blueprints", "managing-blueprints", "reusable-content-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "A blueprint is a saved Exchange setup. Instead of entering the same name, documents, permissions, and participants each time, save them once and start every similar Exchange from the blueprint.",
        },
        {kind: "heading", text: "What a blueprint stores"},
        {
            kind: "list",
            items: [
                "The Exchange name, description, and initial message.",
                "Document slots, each with a title, an optional file type restriction, and a **Required** flag. A slot can also link to a file from the [Document Library](document-library-overview).",
                "Permissions, such as whether recipients can add, delete, download, update, or upload documents, and whether they must sign in.",
                "Participants from your own organization, when you save a blueprint from the new Exchange dialog.",
                "A business schema with default values for its fields. See [Fields and schemas](fields-overview).",
                "Optionally, an Information Request template. See [Building a template](request-templates).",
            ],
        },
        {
            kind: "paragraph",
            text: "A blueprint never stores who receives the Exchange. You choose the recipient each time you start one. Names, descriptions, and document titles can contain variable tokens that are filled in when the Exchange is created. See [Using variable tokens](using-variable-tokens).",
        },
        {kind: "heading", text: "Where blueprints live"},
        {
            kind: "table",
            columns: ["Tab", "Who can see it", "Who manages it"],
            rows: [
                ["My blueprints", "Only you", "You"],
                ["Organization", "Members, once a blueprint is Active and Published", "Organization admins"],
                ["Platform", "Everyone whose plan includes blueprints", "App Admins"],
            ],
        },
        {
            kind: "paragraph",
            text: "Manage blueprints under **Settings** > **Content** > **Blueprints**. When you start an Exchange, **From blueprint** opens a picker with the same three tabs. Free plans do not include blueprints. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Learn more"},
        {
            kind: "list",
            items: [
                "[Starting an Exchange from a blueprint](using-blueprints): pick a blueprint and send.",
                "[Creating and managing blueprints](managing-blueprints): build and edit your own.",
                "[Organization blueprints](org-blueprints): share blueprints with your team.",
                "[Platform blueprints](blueprint-platform): copy a ready-made blueprint.",
            ],
        },
    ],
};
