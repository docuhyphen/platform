import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const exchangeDocumentsArticle: HelpArticleDefinition = {
    id: "exchange-document-cards",
    title: "Working with Exchange documents",
    summary: "Upload, preview, search, sort, and download the documents on an Exchange.",
    keywords: ["documents", "upload", "re-upload", "version", "zip", "download", "preview", "thumbnail", "grid", "strip", "sort"],
    audiences: ["everyone"],
    related: ["document-notes-and-comments", "manage-access", "exchange-lifecycle"],
    blocks: [
        {
            kind: "paragraph",
            text: "The **Documents** tab of an Exchange lists every document slot with its upload status. Use it to upload files, preview them, and download them when your permissions allow.",
        },
        {kind: "heading", text: "Upload progress"},
        {
            kind: "paragraph",
            text: "A progress bar beside the tabs shows how many documents have an uploaded file. It updates as files are uploaded, replaced, added, or removed. The button beside it, **Download all uploaded documents**, downloads them as a ZIP file when you are permitted to download.",
        },
        {kind: "heading", text: "Choose a view"},
        {
            kind: "paragraph",
            text: "Documents show as a grid of thumbnails, each with the first page of the file. Select a document to preview it. The documents then move into a strip above the preview, and selecting another card in the strip changes the preview. Use the grid button next to the strip to go back to the thumbnail grid.",
        },
        {
            kind: "paragraph",
            text: "To open the first document straight away, turn on **Automatically preview documents** under **Settings** > **Personal** > **Preferences**. While a thumbnail is prepared, or when none can be made, a document icon shows instead and the document still opens normally.",
        },
        {kind: "heading", text: "Search, filter, and sort"},
        {
            kind: "steps",
            items: [
                "Select **Search and filter documents** to show the toolbar.",
                "Enter text in **Search documents** to match document titles.",
                "Choose **All**, **Not uploaded**, or **Uploaded**. The number beside each counts documents in the whole Exchange.",
                "Open the sort menu and choose **Default order**, **Not uploaded first**, **Recently uploaded**, **Name A-Z**, or **Name Z-A**. Sorting changes only how the cards are ordered for you.",
            ],
        },
        {kind: "heading", text: "Upload and re-upload"},
        {
            kind: "list",
            items: [
                "Select **Upload** on a card to add the first file to a document.",
                "Select **Re-upload** to add another file to a document that already has one.",
                "In the grid, the same actions are in the three-dot menu on each card, along with **Download**, **Preview**, **Edit**, and **Delete**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Actions you cannot use are turned off. This happens when your role or the Exchange options do not allow them, or when the Exchange is **Ended** or **Rescinded**. See [Managing access and permissions](manage-access).",
        },
        {kind: "heading", text: "Version history"},
        {
            kind: "paragraph",
            text: "Open a document and select its **Versions** tab to see earlier files. The tab appears only when your plan includes document version history. See [Plans and allowances](plans-and-allowances).",
        },
        {
            kind: "note",
            text: "The same sidebar holds **Notes/Comments**. See [Notes and comments](document-notes-and-comments).",
        },
    ],
};
