import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const organizationBlueprintsArticle: HelpArticleDefinition = {
    id: "org-blueprints",
    title: "Organization blueprints",
    summary: "Create, publish, and manage blueprints that every member of your organization can start Exchanges from.",
    keywords: ["organization blueprint", "publish", "unpublish", "draft", "shared blueprint", "team", "activate", "admin"],
    audiences: ["organization-admin"],
    related: ["blueprint-overview", "managing-blueprints", "role-permission-matrix"],
    blocks: [
        {
            kind: "paragraph",
            text: "Organization blueprints give every member the same starting point for common Exchanges. Organization admins build and publish them, and members pick them from the **Organization** tab when they start an Exchange. See [Roles and permissions](role-permission-matrix) for who can manage them.",
        },
        {kind: "heading", text: "Create an organization blueprint"},
        {
            kind: "steps",
            items: [
                "Open **Settings** > **Content** > **Blueprints** and select the **Organization** tab.",
                "Select **Create blueprint**.",
                "Fill in the editor tabs, which are the same as for your own blueprints. See [Creating and managing blueprints](managing-blueprints).",
                "Select **Create blueprint** again to save.",
                "Open the **More actions** menu on the new card and select **Publish**.",
            ],
        },
        {kind: "heading", text: "Who sees a blueprint"},
        {
            kind: "paragraph",
            text: "A new blueprint is a Draft. Members see a blueprint in the picker only when it is both Published and Active.",
        },
        {
            kind: "table",
            columns: ["State", "Meaning"],
            rows: [
                ["Draft", "Visible only to organization admins in Settings."],
                ["Published", "Visible to members, as long as it is also Active."],
                ["Active", "Available to use. Deactivate a blueprint to hide it without unpublishing it."],
                ["Inactive", "Hidden from the picker for members."],
            ],
        },
        {kind: "heading", text: "Manage organization blueprints"},
        {
            kind: "list",
            items: [
                "**Edit** opens the editor.",
                "**Publish** or **Unpublish** moves a blueprint between Published and Draft.",
                "**Activate** or **Deactivate** shows or hides it in the picker.",
                "**Duplicate** makes an inactive copy in your own blueprints.",
                "**Delete** permanently removes it.",
            ],
        },
        {
            kind: "paragraph",
            text: "Organization admins cannot see other people's personal blueprints. Some changes may ask for a verification code before they are saved.",
        },
    ],
};
