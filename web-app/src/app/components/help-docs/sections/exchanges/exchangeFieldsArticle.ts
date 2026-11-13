import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const exchangeFieldsArticle: HelpArticleDefinition = {
    id: "using-exchange-fields",
    title: "Using fields on an Exchange",
    summary: "Attach a schema to an Exchange and record structured values against it.",
    keywords: ["business fields", "schema", "values", "read only", "yes no", "date time", "details tab", "structured data", "save values"],
    audiences: ["everyone"],
    related: ["fields-overview", "starting-an-exchange", "manage-access", "exchange-lifecycle"],
    blocks: [
        {
            kind: "paragraph",
            text: "Fields let an Exchange hold structured values, such as text, numbers, dates, and choices, defined by a published schema. The values travel with the Exchange so everyone records the same information. Organization admins build schemas under **Settings** > **Content** > **Fields**. See [Fields and schemas](fields-overview).",
        },
        {kind: "heading", text: "Choose a schema"},
        {
            kind: "paragraph",
            text: "You can choose a schema in two places. While you start an Exchange, the **Business Fields** step lets you pick a **Business schema** and fill in its values. It appears only when your plan includes business fields and a published schema is available to you. You can also open an existing Exchange, select its **Details** tab, pick a schema, and select **Assign**.",
        },
        {
            kind: "paragraph",
            text: "Choosing a schema, or removing it, is for the Exchange owner or an administrator of it. Someone with edit access can fill in and save values for the assigned schema but cannot change or remove the schema. Everyone else sees the values as read-only.",
        },
        {kind: "heading", text: "Remove a schema"},
        {
            kind: "steps",
            items: [
                "Open the **Details** tab of a **Pending** Exchange.",
                "Select **Remove schema**.",
                "Confirm with **Remove schema and values**. This also deletes the values recorded against it.",
            ],
        },
        {kind: "heading", text: "Enter values"},
        {
            kind: "paragraph",
            text: "Each field shows the control that suits its type, such as a text box, number, date picker, or list. Required fields are marked. Select **Save values** to store what you entered. Only the fields you changed are saved, so you can fill in some now and return to the rest later.",
        },
        {
            kind: "list",
            items: [
                "A Yes or No field has three states: Yes, No, and not answered. A field you have not reached stays unanswered rather than becoming No. Use the clear control to take an answer back.",
                "A Date and time field records the exact moment you chose and shows it in your own time zone, so a colleague in another zone sees the same moment correctly.",
            ],
        },
        {
            kind: "paragraph",
            text: "If someone else saves values after you opened the tab, your save is not applied and you are told so. The latest values load, and your own entries stay in the form so you can compare them and save again.",
        },
        {kind: "heading", text: "Read-only fields"},
        {
            kind: "paragraph",
            text: "A field the schema marks as read only shows a **Read only** badge and cannot be edited by anyone. Its value comes only from the default value set in the schema.",
        },
        {kind: "heading", text: "When values can change"},
        {
            kind: "paragraph",
            text: "You can choose, edit, and remove a schema only while the Exchange is **Pending**. Once it is **Active** or closed, the **Details** tab shows the recorded values as read-only. The tab appears only when your own plan includes business fields.",
        },
        {kind: "heading", text: "Who sees which fields"},
        {
            kind: "paragraph",
            text: "Members of the organization that owns the Exchange see every field. Recipients from another organization see only the fields the schema makes public. When none are public, the tab says that no more details have been shared with them.",
        },
    ],
};
