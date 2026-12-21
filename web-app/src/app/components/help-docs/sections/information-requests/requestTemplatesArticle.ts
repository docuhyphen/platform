import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestTemplatesArticle: HelpArticleDefinition = {
    id: "request-templates",
    title: "Building a template",
    summary: "Build a reusable Information Request template with sections, items, groups, conditions, and review stages.",
    keywords: ["template", "questionnaire", "requirement", "section", "group", "condition", "stage", "editor", "schema"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Templates",
    related: ["request-template-publishing", "request-template-versions", "request-creating", "fields-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "A template is a reusable request: its sections, the items each section asks for, repeated groups, conditions, review stages, and settings. Publishing a template creates a version that requests are made from, and a published version never changes.",
        },
        {kind: "heading", text: "Open the template list"},
        {
            kind: "paragraph",
            text: "Go to **Settings** > **Content** > **Information Requests**. Use **My templates** for your own templates, **Organization** for the selected organization, and **Platform** for templates provided by DocuHyphen. Select **New template** to create a draft in the chosen list.",
        },
        {
            kind: "list",
            items: [
                "Organization Owners and Administrators manage organization templates and are the only members who see unpublished drafts. Other members see published versions.",
                "Platform templates are authored by App Admins. Everyone else reads the published versions and can copy them.",
                "The tab appears only when the workspace you are in has a plan with Information Requests. See [Plans and allowances](plans-and-allowances).",
            ],
        },
        {kind: "heading", text: "The editor"},
        {
            kind: "table",
            columns: ["Tab", "What you set"],
            rows: [
                ["Sections", "The sections and the items each one asks for."],
                ["Groups", "Sets of items that repeat once per entry."],
                ["Conditions", "Rules that show or hide an item based on earlier answers."],
                ["Review", "Review stages, their order, and how each decides an item."],
                ["Settings", "The schema, whether the request is submitted whole or in parts, and the purpose for reusing accepted answers."],
                ["Versions", "What has been published. See [Template versions and copies](request-template-versions)."],
            ],
        },
        {kind: "heading", text: "Sections and items"},
        {
            kind: "paragraph",
            text: "Select **Add section**, then **Add requirement** inside it. Each item is one of three kinds:",
        },
        {
            kind: "list",
            items: [
                "**Typed answer**: collected in a field of the template's schema.",
                "**Document**: a file, with the file types it accepts and an evidence policy.",
                "**Confirmation**: a statement a party confirms.",
            ],
        },
        {
            kind: "paragraph",
            text: "Each item has a key, a prompt, help text, whether it is required, optional, or asked only when a condition is true, who answers it, and whether it is reviewed. An answer can change until it is first submitted and then stays fixed unless a reviewer returns it for correction. A label in **Confidentiality compartment** protects the item, so people can see and answer it only shortly after verifying again.",
        },
        {kind: "heading", text: "Who answers"},
        {
            kind: "list",
            items: [
                "**Answered by** offers Contributor and Preparer, plus Attestor for a confirmation. **Roles that confirm** offers all three.",
                "A Subject is who or what the request is about and can neither answer nor confirm.",
                "An Attestor can only confirm. It cannot provide typed data or files.",
                "A field that is not marked **Public** can be answered only by people inside the request's owner. Issuing a request that gives such an item to someone outside is refused. The editor notes this under **Collected field**.",
            ],
        },
        {kind: "heading", text: "Groups and conditions"},
        {
            kind: "paragraph",
            text: "A group repeats its items once per entry, with a minimum and maximum number of entries, and can be nested inside another group. Each group must hold at least one item.",
        },
        {
            kind: "paragraph",
            text: "A condition tests earlier answers and says what happens to hidden answers when it turns false. Only an item that is asked when a condition is true has one. A condition reads an item's answer or a field's value, never a confirmation. The editor refuses conditions that depend on each other in a loop, and, when the request is submitted in parts, a condition that reads an answer from another part. Enter a compared value the way its field is typed: **Yes** or **No**, one of the field's options, a date, or a number.",
        },
        {kind: "heading", text: "Settings"},
        {
            kind: "paragraph",
            text: "Typed answers are recorded against a schema made for Information Requests, chosen when the schema is created in **Settings** > **Content** > **Fields** under **Used for**. A template can use a platform schema, and an organization template can also use the organization's schemas. When a request is submitted in parts, a document and any alternative that completes it belong to the same part.",
        },
        {kind: "heading", text: "Limits"},
        {
            kind: "table",
            columns: ["Limit", "Maximum"],
            rows: [
                ["Groups per version", "100"],
                ["Nesting depth of groups", "5"],
                ["Items per version", "500"],
                ["Conditions per version", "500"],
                ["Tests in one condition", "50"],
                ["Required entries in a group", "100"],
                ["Allowed entries in a group", "1000"],
            ],
        },
    ],
};
