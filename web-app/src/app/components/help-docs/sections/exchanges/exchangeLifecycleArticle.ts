import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const exchangeLifecycleArticle: HelpArticleDefinition = {
    id: "exchange-lifecycle",
    title: "Exchange lifecycle",
    summary: "How an Exchange moves from Pending to Active to Ended, and where to find each stage.",
    keywords: ["status", "pending", "active", "ended", "rejected", "rescinded", "archive", "stages", "flow", "draft", "completed"],
    audiences: ["everyone"],
    related: ["starting-an-exchange", "ending-and-rescinding", "key-concepts"],
    blocks: [
        {
            kind: "paragraph",
            text: "An Exchange is a named set of documents that its owner sends to a recipient. It always has one status, and that status decides what people can do with it and which list tab it appears in. This section covers each part of the journey.",
        },
        {kind: "heading", text: "In this section"},
        {
            kind: "list",
            items: [
                "[Starting an Exchange](starting-an-exchange): create one and choose its recipients.",
                "[Finding your Exchanges](finding-exchanges): the Requests, Active, and Archive tabs.",
                "[Responding to an Exchange](responding-to-an-exchange): accept or decline one you received.",
                "[Working with Exchange documents](exchange-document-cards): upload, preview, version, and download files.",
                "[Notes and comments](document-notes-and-comments): discuss a document with the people on the Exchange.",
                "[Managing access and permissions](manage-access): add people and choose what each can do.",
                "[Using fields on an Exchange](using-exchange-fields): collect structured values with a schema.",
                "[Ending or rescinding an Exchange](ending-and-rescinding): close one, withdraw one, or delete one.",
            ],
        },
        {kind: "heading", text: "Statuses"},
        {
            kind: "table",
            columns: ["Status", "Meaning", "List tab"],
            rows: [
                ["Pending", "Sent, and waiting for the recipient to accept or decline.", "Requests (Incoming for the recipient, Outgoing for the owner)"],
                ["Active", "Accepted. Everyone with access works on it.", "Active"],
                ["Ended", "Finished. It is read-only.", "Archive"],
                ["Rejected", "The recipient declined it, or an approval workflow rejected it. It is read-only.", "Archive"],
                ["Rescinded", "The owner withdrew it. It is read-only.", "Archive"],
            ],
        },
        {kind: "heading", text: "Typical flow"},
        {
            kind: "steps",
            items: [
                "The owner starts the Exchange, adds documents, and chooses recipients. It is now **Pending**.",
                "The recipient accepts it from **Requests**. It becomes **Active**. If the recipient declines, it becomes **Rejected**.",
                "Everyone with access works on it: they open documents, upload files, and add notes and comments.",
                "The owner ends the Exchange when the work is done. It becomes **Ended** and moves to **Archive**.",
            ],
        },
        {
            kind: "paragraph",
            text: "While an Exchange is Pending or Active, its owner can rescind it instead, for example when it was sent in error. A rejected Exchange can be recreated from its **Recreate request** menu item.",
        },
        {kind: "heading", text: "Ending with open Information Requests"},
        {
            kind: "paragraph",
            text: "An Exchange cannot end while an Information Request that must finish first is still open. Other open requests can be cancelled as part of ending it. See [Ending or rescinding an Exchange](ending-and-rescinding) for the dialog and who can cancel.",
        },
        {
            kind: "note",
            text: "How many Exchanges you can create or keep open depends on your plan. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Exchange history"},
        {
            kind: "paragraph",
            text: "People who can review their organization's audit see an **Audit** tab on each Exchange that lists what happened to it and when. See [Audit workspace](audit-workspace-overview).",
        },
    ],
};
