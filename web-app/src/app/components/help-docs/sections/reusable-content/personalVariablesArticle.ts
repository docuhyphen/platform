import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const personalVariablesArticle: HelpArticleDefinition = {
    id: "managing-personal-variables",
    title: "Managing personal variables",
    summary: "Create private variables that only you can use in your Exchanges and blueprints.",
    keywords: ["personal variable", "my variables", "key", "default value", "private", "create variable", "token"],
    audiences: ["everyone"],
    related: ["variables-overview", "using-variable-tokens", "managing-org-variables"],
    blocks: [
        {
            kind: "paragraph",
            text: "A personal variable stores a value you reuse, such as a project code or a signature line. Only you can see and use your personal variables, and not even organization admins can see them. Free plans do not include variables. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Create a personal variable"},
        {
            kind: "steps",
            items: [
                "Open **Settings** > **Automation** > **Variables** and select the **My variables** tab.",
                "Select **Create variable**.",
                "Enter a **Key** in uppercase letters, digits, and underscores. The key is converted to uppercase as you type.",
                "Optionally enter a **Default value**.",
                "Select **Save**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Use it as `{{KEY}}` in your own Exchanges and blueprints. See [Using variable tokens](using-variable-tokens). The people who receive your Exchange see the finished text, not the variable.",
        },
        {kind: "heading", text: "Edit or delete"},
        {
            kind: "paragraph",
            text: "Open the **More actions** menu on a variable to edit or delete it. You can change the default value but not the key. To rename a variable, create a new one. Some changes may ask for a verification code.",
        },
        {kind: "heading", text: "Use a different value for one Exchange"},
        {
            kind: "paragraph",
            text: "When a blueprint contains your variables, the **Fill in variables** panel lets you change a value for that Exchange without changing the saved default.",
        },
        {
            kind: "note",
            text: "If your organization has a variable with the same key as yours, the organization variable is used. Choose keys that do not overlap with your organization's.",
        },
    ],
};
