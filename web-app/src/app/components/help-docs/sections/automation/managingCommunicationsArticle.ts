import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const managingCommunicationsArticle: HelpArticleDefinition = {
    id: "managing-communications",
    title: "Managing communications",
    summary: "Create, preview, publish, duplicate, and delete reusable communications.",
    keywords: ["create communication", "edit message", "preview", "sample variables", "publish", "duplicate", "delete", "subject", "body"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Communications",
    related: ["communications-overview", "communications-in-workflows", "using-variable-tokens", "managing-workflows"],
    blocks: [
        {
            kind: "paragraph",
            text: "Use the **Communications** tab to write messages once and reuse them in workflows. Go to **Settings** > **Automation** > **Communications**. The tabs are **My Communications**, **Organization**, and **Platform**. See [Communications overview](communications-overview) for who can manage each.",
        },
        {kind: "heading", text: "Find communications"},
        {
            kind: "paragraph",
            text: "Enter text in **Search communications**. Use **Filter communications** to narrow by **Active**, **Inactive**, **Published**, or **Draft**, or by tag. Sort by **Recently updated**, **Name (A-Z)**, **Name (Z-A)**, or **Subject (A-Z)**.",
        },
        {kind: "heading", text: "Create a communication"},
        {
            kind: "steps",
            items: [
                "Select **My Communications**, or **Organization** if you are an organization admin.",
                "Select **Create Communication**.",
                "Enter a **Name** and, if you like, a **Summary**.",
                "Enter the **Subject**. It is the email subject line.",
                "Enter the **Body**. It is written in Markdown and is used for both the email and the in-app notification.",
                "Add **Tags** if you want to find it later, then select **Create Communication**.",
            ],
        },
        {
            kind: "paragraph",
            text: "In **Subject** and **Body**, type `{{` to insert a variable, or select a token under **Available tokens**.",
        },
        {kind: "heading", text: "Edit a communication"},
        {
            kind: "paragraph",
            text: "Open the **More actions** menu of a communication, select **Edit**, make your changes on the **Details** tab, and select **Save Changes**.",
        },
        {kind: "heading", text: "Preview a communication"},
        {
            kind: "steps",
            items: [
                "Save the communication, then open it with **Edit**. The **Preview** tab works only on a saved communication.",
                "Select the **Preview** tab.",
                "Optional: enter values in **Sample variables (JSON)** to stand in for tokens, using double quotes, for example `{\"exchangeName\": \"Contract Review\"}`.",
                "Select **Render Preview** to see the finished subject and body.",
            ],
        },
        {kind: "heading", text: "More actions"},
        {
            kind: "table",
            columns: ["Action", "What it does"],
            rows: [
                ["**Publish** or **Unpublish**", "Shows or hides an organization communication for members. Not available in **My Communications**."],
                ["**Activate** or **Deactivate**", "Turns the communication on or off for workflows."],
                ["**Duplicate**", "Makes an inactive copy named with (copy) in **My Communications**. It is the way to get an editable version of a **Platform** communication."],
                ["**Delete**", "Removes the communication. Steps that used it send the default message instead."],
            ],
        },
    ],
};
