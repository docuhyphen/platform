import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestTemplateVersionsArticle: HelpArticleDefinition = {
    id: "request-template-versions",
    title: "Template versions and copies",
    summary: "View, reuse, retire, and copy the published versions of an Information Request template.",
    keywords: ["version", "retire", "copy", "clone", "draft", "published", "template history"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Templates",
    related: ["request-templates", "request-template-publishing", "using-blueprints"],
    blocks: [
        {
            kind: "paragraph",
            text: "Every published version of a template stays fixed, and a request keeps the version it started with. Use versions to change a template over time without touching requests already in progress.",
        },
        {kind: "heading", text: "View versions"},
        {
            kind: "paragraph",
            text: "Open a template and select its **Versions** tab. It lists each published and retired version with its date. The version the editor shows is marked **Shown**. Select **View version** beside another one to open it read-only, and select **Show current version** to return to the draft or the newest published version.",
        },
        {kind: "heading", text: "Act on a version"},
        {
            kind: "paragraph",
            text: "When more than one version is published, choose one in **Version to act on**. Then:",
        },
        {
            kind: "list",
            items: [
                "**Start a new draft from version** opens a draft from it when no draft is open.",
                "**Retire version** stops new requests from using it.",
                "**Copy as a new Template** starts another template from it.",
            ],
        },
        {
            kind: "paragraph",
            text: "People who can read a list without authoring in it see only templates with a published version, and can still copy one into a list they author.",
        },
        {kind: "heading", text: "Retire a version"},
        {
            kind: "paragraph",
            text: "Requests that already use a retired version keep it. Blueprints that name it must choose another published version before they create requests again. See [Starting an Exchange from a blueprint](using-blueprints).",
        },
        {
            kind: "note",
            text: "Retiring the only published version needs care. With no draft open, it ends the template, because nothing can start from a retired version. With a draft open, no request can start from the template until that draft is published. The dialog says which applies before you confirm.",
        },
        {
            kind: "paragraph",
            text: "A template whose versions are all retired shows **All versions retired** and opens its latest retired version read-only. Its retired versions stay listed.",
        },
        {kind: "heading", text: "Copy a template"},
        {
            kind: "steps",
            items: [
                "Select **Copy as a new Template**.",
                "Choose where the copy goes in **Copy into**, if you can choose.",
                "Enter a **Name**, a **Key**, and a **Description**. The description starts as the original's.",
                "Confirm. The copy starts as a draft.",
            ],
        },
        {
            kind: "paragraph",
            text: "The copy keeps the schema of the version you copied. Copying to a different owner, such as an organization template into **My Templates**, works only when that schema is a platform schema. Otherwise the copy is refused, and the dialog explains this. To use a platform template, copy it into **My Templates** or your organization.",
        },
    ],
};
