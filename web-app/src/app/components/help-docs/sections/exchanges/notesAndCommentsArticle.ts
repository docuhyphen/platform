import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const notesAndCommentsArticle: HelpArticleDefinition = {
    id: "document-notes-and-comments",
    title: "Notes and comments",
    summary: "Discuss a document with the people on an Exchange, tie a note to a page, and keep some notes internal.",
    keywords: ["comment", "note", "discuss", "page", "internal", "unread", "draft", "reader", "annotate", "feedback"],
    audiences: ["everyone"],
    related: ["exchange-document-cards", "manage-access", "exchange-lifecycle"],
    blocks: [
        {
            kind: "paragraph",
            text: "Notes and comments let everyone on an Exchange discuss a document where it lives. They are available on every plan, and new ones appear in real time.",
        },
        {kind: "heading", text: "Open the panel"},
        {
            kind: "list",
            items: [
                "In the preview, open the document sidebar and select the **Notes/Comments** tab.",
                "When you enlarge a document or open it in full screen, select **Show notes and comments** in the reader controls to open the same panel beside the document. Select **Hide notes and comments**, or the close button in the panel, to return to the full document.",
            ],
        },
        {kind: "heading", text: "Add a note or comment"},
        {
            kind: "steps",
            items: [
                "Enter your text in **Add note or comment**.",
                "To tie it to the page you are reading, keep **Link to page** selected. It is selected by default. Clear it to post a note that belongs to the whole document.",
                "Select **Send comment**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Select the page button on a comment to move the preview to that page.",
        },
        {kind: "heading", text: "Internal notes"},
        {
            kind: "paragraph",
            text: "When you work inside an organization, an **Internal** option appears. An internal note is visible only to active members of the selected organization, so people outside it, such as recipients, cannot see it. It does not appear in your personal workspace.",
        },
        {kind: "heading", text: "Good to know"},
        {
            kind: "list",
            items: [
                "A badge on the notes button shows unread activity.",
                "Text you have not sent is kept as a draft when you close and reopen the panel.",
                "On a desktop screen, drag the divider on the left of the panel to resize it. Your width is remembered.",
                "If comments cannot load or send, follow the message in the panel and try again.",
            ],
        },
    ],
};
