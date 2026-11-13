import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const platformBlueprintsArticle: HelpArticleDefinition = {
    id: "blueprint-platform",
    title: "Platform blueprints",
    summary: "Browse ready-made blueprints from App Admins and copy one to make it your own.",
    keywords: ["platform blueprint", "ready-made", "clone", "copy", "starter", "built-in", "customize"],
    audiences: ["everyone"],
    related: ["blueprint-overview", "using-blueprints", "managing-blueprints"],
    blocks: [
        {
            kind: "paragraph",
            text: "Platform blueprints are ready-made setups that App Admins provide for common Exchanges. They are available when your plan includes blueprints. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Browse and use them"},
        {
            kind: "steps",
            items: [
                "Open the **Start Exchange** menu and select **From Blueprint**, or open **Settings** > **Content** > **Blueprints**.",
                "Select the **Platform** tab and browse by name, summary, or tag.",
                "In the picker, select **Use Blueprint** to pre-fill your Exchange. See [Starting an Exchange from a blueprint](using-blueprints).",
            ],
        },
        {kind: "heading", text: "Copy a platform blueprint"},
        {
            kind: "paragraph",
            text: "Platform blueprints cannot be changed, but you can copy one and edit the copy. On the **Platform** tab in Settings, open the **More actions** menu on a blueprint and select **Clone to My Collection**. Organization admins can also select **Clone to Organization**.",
        },
        {
            kind: "paragraph",
            text: "The copy starts inactive so you can review it first. Select **Activate** when it is ready, and change it in the editor as described in [Creating and managing blueprints](managing-blueprints). Later changes to the platform original do not affect your copy.",
        },
    ],
};
