import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const organizationVariablesArticle: HelpArticleDefinition = {
    id: "managing-org-variables",
    title: "Managing organization variables",
    summary: "Define shared variables, such as a department name or standard wording, that every member can use as tokens.",
    keywords: ["organization variable", "shared variable", "key", "default value", "admin", "token", "org variable"],
    audiences: ["organization-admin"],
    related: ["variables-overview", "using-variable-tokens", "managing-sequences", "role-permission-matrix"],
    blocks: [
        {
            kind: "paragraph",
            text: "An organization variable holds a value that everyone in your organization can drop into Exchanges and blueprints as a token. Organization admins create and edit them, and members use them. See [Roles and permissions](role-permission-matrix).",
        },
        {kind: "heading", text: "Create an organization variable"},
        {
            kind: "steps",
            items: [
                "Open **Settings** > **Automation** > **Variables** and select the **Organization** tab.",
                "Select **Create Variable**.",
                "Enter a **Key** in uppercase letters, digits, and underscores.",
                "Optionally enter a **Default Value**.",
                "Select **Save**.",
            ],
        },
        {
            kind: "paragraph",
            text: "The variable is available to members straight away as `{{KEY}}`. Members can enter a different value for a single Exchange without changing the saved one. See [Using variable tokens](using-variable-tokens).",
        },
        {kind: "heading", text: "Edit or delete"},
        {
            kind: "paragraph",
            text: "Open the **More actions** menu on a variable to edit or delete it. You can change the default value but not the key. Blueprints and Exchanges that still use a deleted variable keep its token in the text as written. Some changes may ask for a verification code.",
        },
        {
            kind: "note",
            text: "When a personal variable has the same key as an organization variable, the organization variable is used. System variables listed on the **Platform** tab cannot be overridden.",
        },
    ],
};
