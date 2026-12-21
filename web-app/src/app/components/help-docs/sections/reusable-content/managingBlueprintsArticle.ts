import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const managingBlueprintsArticle: HelpArticleDefinition = {
    id: "managing-blueprints",
    title: "Creating and managing blueprints",
    summary: "Build a blueprint in the editor or from a new Exchange, then edit, deactivate, duplicate, or delete it.",
    keywords: ["create blueprint", "edit blueprint", "blueprint editor", "duplicate", "deactivate", "required", "permissions", "my blueprints"],
    audiences: ["everyone"],
    related: ["blueprint-overview", "using-blueprints", "document-library-overview", "fields-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "Your own blueprints appear on the **My blueprints** tab, and only you can see them. Free plans do not show blueprint creation. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Create a blueprint in Settings"},
        {
            kind: "steps",
            items: [
                "Open **Settings** > **Content** > **Blueprints** and select the **My blueprints** tab.",
                "Select **Create blueprint**.",
                "Fill in the editor tabs described below.",
                "Select **Create blueprint** again to save.",
            ],
        },
        {kind: "heading", text: "Create a blueprint from a new Exchange"},
        {
            kind: "paragraph",
            text: "Fill in a new Exchange, then select **Save as blueprint** in the dialog title bar. Enter a name, an optional summary, and tags, and select **Save blueprint**. This also saves the participants you chose, which the editor in Settings does not offer.",
        },
        {kind: "heading", text: "Editor tabs"},
        {
            kind: "table",
            columns: ["Tab", "What you set"],
            rows: [
                ["Details", "**Blueprint name** (required), **Blueprint summary**, and tags. Expand **Exchange details** to set the **Exchange Name**, **Exchange description**, and **Initial share message** that new Exchanges start with."],
                ["Documents", "Document slots. Select **Add document** or **Pick from library**. Each slot has a name, **Restrict upload type**, and **Required**."],
                ["Business Fields", "A published schema and default values for its fields. See [Fields and schemas](fields-overview)."],
                ["Information Request", "A published template to start a request with each Exchange. Shown only when your plan includes Information Requests. See [Building a template](request-templates)."],
                ["Permissions", "**Require recipient sign-in** and the **Allow document addition**, **Allow document deletion**, **Allow document download**, **Allow document update**, and **Allow document upload** options."],
            ],
        },
        {
            kind: "note",
            text: "**Required** is a reminder for whoever prepares the Exchange. Nothing stops an Exchange from ending while a required slot is empty.",
        },
        {
            kind: "paragraph",
            text: "A slot picked from the library shows **Linked from library**. Select **Unlink** to turn it back into an ordinary slot. Names and descriptions can contain variable tokens. See [Using variable tokens](using-variable-tokens).",
        },
        {kind: "heading", text: "Manage existing blueprints"},
        {
            kind: "paragraph",
            text: "Open the **More actions** menu on a blueprint card.",
        },
        {
            kind: "table",
            columns: ["Action", "What it does"],
            rows: [
                ["Edit", "Opens the editor."],
                ["Deactivate or Activate", "Hides a blueprint from the picker, or shows it again, without deleting it."],
                ["Duplicate", "Makes a copy that starts inactive."],
                ["Delete", "Permanently removes the blueprint."],
            ],
        },
        {
            kind: "paragraph",
            text: "Some changes may ask for a verification code before they are saved.",
        },
    ],
};
