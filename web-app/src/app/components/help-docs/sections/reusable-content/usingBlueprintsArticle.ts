import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const usingBlueprintsArticle: HelpArticleDefinition = {
    id: "using-blueprints",
    title: "Starting an Exchange from a blueprint",
    summary: "Pick a saved blueprint to pre-fill a new Exchange, then choose a recipient and send.",
    keywords: ["from blueprint", "use blueprint", "pre-fill", "picker", "save as blueprint", "start exchange", "defaults"],
    audiences: ["everyone"],
    related: ["starting-an-exchange", "blueprint-overview", "using-variable-tokens"],
    blocks: [
        {
            kind: "paragraph",
            text: "Starting from a blueprint fills in a new Exchange with the setup you saved, so you only choose a recipient and adjust what changed. Free plans do not show **From blueprint**. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Start from a blueprint"},
        {
            kind: "steps",
            items: [
                "Open the **Start Exchange** menu and select **From blueprint**.",
                "Choose a tab: **My blueprints**, **Platform**, or **Organization** (shown when you belong to a registered organization).",
                "Select **Use blueprint** on the card you want.",
                "Review the pre-filled details. Everything can be edited before you send.",
                "Choose the recipient and select **Start Exchange**. See [Starting an Exchange](starting-an-exchange).",
            ],
        },
        {kind: "heading", text: "What is pre-filled"},
        {
            kind: "list",
            items: [
                "The Exchange name, description, and initial message.",
                "Document slots, including linked library files, file type restrictions, and required flags.",
                "Permissions and the recipient sign-in requirement.",
                "Participants from your organization. Anyone who has left the organization, and any group, is left out.",
                "The business schema and its default values, ready to adjust.",
            ],
        },
        {
            kind: "paragraph",
            text: "If the blueprint contains variable tokens, a variable panel lets you review each value before you continue. See [Using variable tokens](using-variable-tokens).",
        },
        {kind: "heading", text: "Blueprints that start an Information Request"},
        {
            kind: "paragraph",
            text: "A card marked **Starts an Information Request** also creates a draft Information Request when you start the Exchange. The Exchange's own documents are then optional, and the summary offers **Manage Information Request**. If the request cannot be created, the Exchange does not start and the message explains why. For example, the template version may have been retired, or your plan may have no Information Request capacity left.",
        },
        {
            kind: "note",
            text: "When your plan does not include Information Requests, the mark is not shown and the Exchange needs its documents as usual.",
        },
        {kind: "heading", text: "Save the form as a blueprint"},
        {
            kind: "paragraph",
            text: "After filling in a new Exchange, select **Save as blueprint** in the dialog title bar. Enter a name, an optional summary, and tags, then select **Save blueprint**. The schema and field values you entered are saved as the blueprint's defaults.",
        },
    ],
};
