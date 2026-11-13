import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const reusableContentOverviewArticle: HelpArticleDefinition = {
    id: "reusable-content-overview",
    title: "Reusable content overview",
    summary: "What you can save once and reuse across Exchanges, and who manages each kind.",
    keywords: ["reusable", "reuse", "library", "blueprints", "variables", "fields", "scopes", "content", "save once"],
    audiences: ["everyone"],
    related: ["document-library-overview", "blueprint-overview", "variables-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "Reusable content saves you from repeating work. Save a document, a setup, or a piece of text once, and use it in every similar Exchange. You find all of it under **Settings** > **Content**, except variables and sequences, which are under **Settings** > **Automation**.",
        },
        {
            kind: "table",
            columns: ["Content", "What it saves", "Where it is used", "Who manages it"],
            rows: [
                ["[Document Library](document-library-overview)", "Files such as standard forms", "Blueprints and new Exchanges", "You for your own, organization admins for shared"],
                ["Blueprints ([overview](blueprint-overview))", "A whole Exchange setup: texts, document slots, permissions, participants, defaults", "Starting an Exchange", "You for your own, organization admins for shared"],
                ["Variables and sequences ([overview](variables-overview))", "Placeholders and counters for names, dates, and numbers", "Exchange names, descriptions, and document titles", "You for personal variables, organization admins for shared variables and sequences"],
                ["Fields and schemas ([overview](fields-overview))", "Structured information to capture on an Exchange", "Exchanges and Information Request templates", "Organization admins"],
            ],
        },
        {kind: "heading", text: "My, Organization, and Platform"},
        {
            kind: "paragraph",
            text: "The Document Library, blueprints, and variables share the same three tabs.",
        },
        {
            kind: "list",
            items: [
                "**My** content is private to you. Free plans do not include it.",
                "**Organization** content is shared with every member. Organization admins create it, and members use it once it is published.",
                "**Platform** content is provided by App Admins. You can browse it and copy it into your own content.",
            ],
        },
        {
            kind: "paragraph",
            text: "See [Plans and allowances](plans-and-allowances) for what each plan includes.",
        },
        {kind: "heading", text: "Articles in this section"},
        {
            kind: "list",
            items: [
                "[Document Library](document-library-overview): add files and pick them into Exchanges.",
                "[Blueprints overview](blueprint-overview): what a blueprint stores.",
                "[Starting an Exchange from a blueprint](using-blueprints): pick one and send.",
                "[Creating and managing blueprints](managing-blueprints): the editor and its tabs.",
                "[Organization blueprints](org-blueprints): publish blueprints for your team.",
                "[Platform blueprints](blueprint-platform): copy a ready-made blueprint.",
                "[Variables and sequences overview](variables-overview): the kinds of placeholders.",
                "[Using variable tokens](using-variable-tokens): insert and override tokens.",
                "[Managing personal variables](managing-personal-variables): your private variables.",
                "[Managing organization variables](managing-org-variables): shared variables.",
                "[Managing sequences](managing-sequences): numbered counters.",
                "[Fields and schemas](fields-overview): structured information on Exchanges.",
            ],
        },
        {
            kind: "paragraph",
            text: "To ask people for information and documents in a structured way, see [Building a template](request-templates). For reusable messages, see [Communications overview](communications-overview).",
        },
    ],
};
