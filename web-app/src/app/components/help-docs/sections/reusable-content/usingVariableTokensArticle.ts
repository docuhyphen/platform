import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const usingVariableTokensArticle: HelpArticleDefinition = {
    id: "using-variable-tokens",
    title: "Using variable tokens",
    summary: "Insert variable and sequence tokens into names and titles, and override their values for one Exchange.",
    keywords: ["token", "insert variable", "chip", "override", "placeholder", "preview", "fill in variables", "curly braces"],
    audiences: ["everyone"],
    related: ["variables-overview", "using-blueprints", "managing-sequences"],
    blocks: [
        {
            kind: "paragraph",
            text: "Tokens turn fixed text into text that fills itself in. Use them in the places where you type a name or title, and each token is replaced with its value when the Exchange is created. See [Variables and sequences overview](variables-overview) for the available kinds.",
        },
        {kind: "heading", text: "Where tokens work"},
        {
            kind: "list",
            items: [
                "Exchange name, description, and initial message.",
                "Document titles.",
                "The same fields in a blueprint, so each Exchange started from it is filled in.",
            ],
        },
        {kind: "heading", text: "Insert a token"},
        {
            kind: "steps",
            items: [
                "In a supported field, type `{{` to open the **Insert Variable** picker.",
                "Search, or look through the **System**, **Sequences**, **Organization variables**, and **Personal variables** groups.",
                "Select a token. It appears in the field as a colored chip.",
            ],
        },
        {
            kind: "paragraph",
            text: "Chip colors show the kind at a glance: the brand color for system tokens, green for sequences, yellow for organization variables, and gray for personal variables. Hover over a chip to see what it will resolve to. A sequence preview shows the next number without using it.",
        },
        {kind: "heading", text: "Override a value for one Exchange"},
        {
            kind: "paragraph",
            text: "When a blueprint contains organization or personal variables, a **Fill in variables** panel lists each one with its saved value. Keep the value or enter a different one. The change applies to this Exchange only and does not change the saved variable.",
        },
        {kind: "heading", text: "How values are chosen"},
        {
            kind: "list",
            items: [
                "System tokens use your profile and the current date.",
                "A value you enter in **Fill in variables** wins over any saved value.",
                "Otherwise the saved value of the organization or personal variable is used.",
                "A sequence token adds one to its counter, but only in the Exchange name. It counts once even if it appears twice in the name.",
            ],
        },
        {
            kind: "note",
            text: "A token with no matching variable stays in the text exactly as written, for example `{{MISSING}}`. Check the chip and the variable's name if you see one in a finished Exchange.",
        },
    ],
};
