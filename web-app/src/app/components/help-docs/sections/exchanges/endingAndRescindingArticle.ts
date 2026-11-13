import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const endingAndRescindingArticle: HelpArticleDefinition = {
    id: "ending-and-rescinding",
    title: "Ending or rescinding an Exchange",
    summary: "Close an Exchange when the work is done, withdraw it, or delete it, and see what changes afterwards.",
    keywords: ["end", "complete", "close", "rescind", "withdraw", "delete", "archive", "cancel requests", "approval", "read-only"],
    audiences: ["everyone"],
    related: ["exchange-lifecycle", "information-requests-overview", "workflow-overview", "finding-exchanges"],
    blocks: [
        {
            kind: "paragraph",
            text: "End an Exchange when its work is finished. Rescind it to withdraw it before that, for example when it was sent by mistake. Only the owner of an Exchange can end, rescind, or delete it.",
        },
        {kind: "heading", text: "End an Exchange"},
        {
            kind: "steps",
            items: [
                "Open the Exchange and select the more actions menu in its header.",
                "Select **End**. The dialog is titled **Ending Exchange**.",
                "Optionally enter a note in **Notes**.",
                "Select **End Exchange**.",
            ],
        },
        {
            kind: "paragraph",
            text: "The Exchange becomes **Ended** and moves to **Archive**, where it is read-only. **End** is turned off once an Exchange is already ended or rescinded.",
        },
        {kind: "heading", text: "Open Information Requests"},
        {
            kind: "paragraph",
            text: "An Exchange cannot end while an Information Request that must finish first is open. The dialog says how many are waiting, and the Exchange stays **Active** until they finish. A request must finish first while **Must finish before the Exchange can end** is turned on for it.",
        },
        {
            kind: "paragraph",
            text: "When the only open requests are ones that do not have to finish first, the dialog offers **Cancel requests and end**. It cancels those requests and ends the Exchange. Only someone who can cancel every one of them can do this. Otherwise the dialog says that only the people who manage them can cancel them. See [Information Requests overview](information-requests-overview).",
        },
        {kind: "heading", text: "When a workflow approves the ending"},
        {
            kind: "paragraph",
            text: "If your organization uses a workflow that approves endings, selecting **End Exchange** starts it instead. The dialog tells you that the Exchange will close when the workflow completes, and you do not need to end it again. See [Workflow overview](workflow-overview).",
        },
        {kind: "heading", text: "Rescind an Exchange"},
        {
            kind: "steps",
            items: [
                "Open the Exchange and select the more actions menu.",
                "Select **Rescind**.",
                "Confirm with **Rescind Exchange**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Rescinding cancels the Exchange without deleting it. It becomes **Rescinded** and moves to **Archive**. You can rescind it only while it is **Pending** or **Active**.",
        },
        {kind: "heading", text: "Delete an Exchange"},
        {
            kind: "paragraph",
            text: "Select **Delete** in the same menu, then confirm with **Yes, Delete**. A short countdown runs first, and you can select **Cancel** to stop it. Delete is also available on ended, rejected, and rescinded Exchanges.",
        },
        {kind: "heading", text: "Rejected Exchanges"},
        {
            kind: "paragraph",
            text: "When a recipient declines, the Exchange is **Rejected** and moves to **Archive**. Its owner can select **Recreate Request** in the menu to start a new Exchange from it.",
        },
        {kind: "heading", text: "After an Exchange closes"},
        {
            kind: "list",
            items: [
                "It appears under **Archive**, not **Active**. See [Finding your Exchanges](finding-exchanges).",
                "Documents, access, and fields can no longer be changed.",
                "Its history stays available for review.",
            ],
        },
    ],
};
