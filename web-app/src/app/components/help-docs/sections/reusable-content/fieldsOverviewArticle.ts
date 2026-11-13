import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const fieldsOverviewArticle: HelpArticleDefinition = {
    id: "fields-overview",
    title: "Fields and schemas",
    summary: "Define reusable fields and group them into schemas that give an Exchange structured information.",
    keywords: ["fields", "schema", "business fields", "field types", "required", "read only", "default value", "section", "visibility", "publish", "version"],
    audiences: ["organization-admin"],
    plans: ["Business"],
    related: ["using-exchange-fields", "blueprint-overview", "request-templates", "plans-and-allowances"],
    blocks: [
        {
            kind: "paragraph",
            text: "Fields let your organization record its own structured information on Exchanges. A field is one reusable attribute, such as a reference number or a due date. A schema groups fields into a set that an Exchange or an Information Request template can use. See [Using fields on an Exchange](using-exchange-fields) for how people fill them in.",
        },
        {kind: "heading", text: "Where to find them"},
        {
            kind: "paragraph",
            text: "Open **Settings** > **Content** > **Fields**. The tab is shown to organization admins whose plan includes business fields, and it has **Fields** and **Schemas** tabs. Select **New field** or **New schema** to create one. You can also view platform fields and schemas provided by App Admins.",
        },
        {kind: "heading", text: "Field types"},
        {
            kind: "table",
            columns: ["Type", "Holds"],
            rows: [
                ["Short text, Long text", "Free text."],
                ["Yes or No", "A choice that can also be left unanswered."],
                ["Integer, Decimal", "Numbers. A Decimal field can have a fixed number of decimal places."],
                ["Date, Date and time", "A day, or an exact moment."],
                ["Single selection, Multiple selection", "One or several values from a list of options you provide."],
            ],
        },
        {kind: "heading", text: "Create a schema"},
        {
            kind: "steps",
            items: [
                "On the **Schemas** tab, select **New schema**.",
                "Enter a **Display name** and a **Description**.",
                "Under **Used for**, choose **Exchanges** or **Information Requests**. This cannot be changed later.",
                "Add fields in **Fields**, and set the options below for each one.",
                "Save the draft, then select **Publish draft** from the schema's **More actions** menu.",
            ],
        },
        {kind: "heading", text: "Options for each field in a schema"},
        {
            kind: "table",
            columns: ["Option", "What it does"],
            rows: [
                ["Required", "Marks the field on the Exchange and refuses a save that clears it."],
                ["Read only", "Nobody can edit the field, so it gets its value only from its default value."],
                ["Section", "Groups fields that share the same section on the Exchange."],
                ["Visibility", "Starts from the field's classification. Only **Public** fields are shown to people outside your organization."],
                ["Default value", "Recorded on the Exchange when the schema is assigned. A value that does not suit the field is refused on save."],
            ],
        },
        {kind: "heading", text: "Publishing and versions"},
        {
            kind: "paragraph",
            text: "A schema starts as a draft. Publishing makes it available and freezes that version. To change a published schema, select **New version**, edit it, and publish again. An Exchange keeps the version it was created with, so older Exchanges stay readable. Select **Retire** when a field or schema is no longer needed. Retiring never removes values already stored on Exchanges.",
        },
        {
            kind: "note",
            text: "If your plan stops including business fields, the tab is hidden. Nothing is deleted, and everything reappears when the plan includes them again. See [Plans and allowances](plans-and-allowances).",
        },
    ],
};
