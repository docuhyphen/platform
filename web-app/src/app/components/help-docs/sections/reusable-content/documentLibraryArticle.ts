import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const documentLibraryArticle: HelpArticleDefinition = {
    id: "document-library-overview",
    title: "Document Library",
    summary: "Store standard documents once and reuse them in blueprints and new Exchanges.",
    keywords: ["library", "files", "upload", "standard documents", "tags", "clone", "templates", "reuse"],
    audiences: ["everyone"],
    related: ["blueprint-overview", "starting-an-exchange", "reusable-content-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "The Document Library keeps the files you send again and again, such as a standard form or a cover letter. Add a file once, then pick it into a blueprint or a new Exchange instead of uploading it every time.",
        },
        {
            kind: "paragraph",
            text: "Find it under **Settings** > **Content** > **Document Library**. Its tabs are **My documents**, **Organization**, and **Platform**. App Admins provide the Platform documents, and everyone with access can browse them.",
        },
        {kind: "heading", text: "Add a document"},
        {
            kind: "steps",
            items: [
                "Open the **My documents** tab, or the **Organization** tab if you are an organization admin adding a shared document.",
                "Select **Create document**, enter a title, and optionally add a description and tags.",
                "Save the document. It now appears in the list with **No file**.",
                "Open its menu, select **Upload file**, choose a file, and upload it.",
            ],
        },
        {
            kind: "paragraph",
            text: "You can upload PDF, DOCX, DOC, XLSX, XLS, PPTX, PPT, PNG, and JPG files. Only documents that have a file can be picked into a blueprint or an Exchange. To swap the file later, select **Replace file** in the same menu.",
        },
        {kind: "heading", text: "Who sees what"},
        {
            kind: "table",
            columns: ["Tab", "Who can see it", "Who can change it"],
            rows: [
                ["My documents", "Only you", "You"],
                ["Organization", "Members, once a document is Active and Published", "Organization admins"],
                ["Platform", "Everyone with access to the Document Library", "App Admins"],
            ],
        },
        {
            kind: "paragraph",
            text: "Organization admins use the document menu to **Publish** or **Unpublish** and to **Activate** or **Deactivate** a document. Members see only documents that are both Published and Active.",
        },
        {kind: "heading", text: "Tags"},
        {
            kind: "paragraph",
            text: "In the document dialog, type a tag in **Tags** and press Enter to add it. Remove a tag with its dismiss icon. Use the tag filter in the toolbar to narrow the list.",
        },
        {kind: "heading", text: "Copy a platform document"},
        {
            kind: "paragraph",
            text: "Open the menu on a Platform document and select **Clone to my collection**. Organization admins can also select **Clone to organization**. The copy has no file, so upload your own version afterward.",
        },
        {kind: "heading", text: "Use library documents"},
        {
            kind: "list",
            items: [
                "In a blueprint, open its **Documents** tab and select **Pick from library**. See [Creating and managing blueprints](managing-blueprints).",
                "When you start an Exchange, select **Pick from library** on the **Documents** tab. See [Starting an Exchange](starting-an-exchange).",
            ],
        },
        {
            kind: "paragraph",
            text: "The file is copied into the Exchange, so recipients receive the document itself.",
        },
        {
            kind: "note",
            text: "Free plans do not show **Pick from library** when starting an Exchange. See [Plans and allowances](plans-and-allowances).",
        },
    ],
};
