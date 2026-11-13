import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const findingExchangesArticle: HelpArticleDefinition = {
    id: "finding-exchanges",
    title: "Finding your Exchanges",
    summary: "Use the Requests, Active, and Archive tabs, search, filters, and sorting to find an Exchange.",
    keywords: ["list", "inbox", "incoming", "outgoing", "search", "filter", "sort", "archive", "requests tab", "find"],
    audiences: ["everyone"],
    related: ["exchange-lifecycle", "responding-to-an-exchange", "information-requests-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "The Exchange list groups every Exchange you can see by where it is in its [lifecycle](exchange-lifecycle). Select an Exchange in the list to open it beside the list.",
        },
        {kind: "heading", text: "The three tabs"},
        {
            kind: "table",
            columns: ["Tab", "What it holds"],
            rows: [
                ["Requests", "Pending Exchanges, with an **Incoming** tab for ones sent to you and an **Outgoing** tab for ones you sent."],
                ["Active", "Exchanges that have been accepted and are in progress."],
                ["Archive", "Ended, Rejected, and Rescinded Exchanges."],
            ],
        },
        {
            kind: "paragraph",
            text: "A badge on **Incoming** and **Outgoing** shows how many Exchanges are waiting. Invitations to join an Exchange as a Trusted Organization participant also appear under **Requests**. See [Responding to an Exchange](responding-to-an-exchange).",
        },
        {
            kind: "note",
            text: "The **Requests** tab holds Exchange invitations, not Information Requests. Information Requests are on an Exchange's own Information Requests tab, and the ones assigned to you are under **Assigned to you**. See [Information Requests overview](information-requests-overview).",
        },
        {kind: "heading", text: "Search, filter, and sort"},
        {
            kind: "steps",
            items: [
                "Enter text in **Search Exchanges** to narrow the list.",
                "Open the filter menu (**Filter Exchanges**) and choose **Initiated by me** or **Initiated by others**. Choose **Clear** to remove the filter.",
                "Choose a sort field: **Date created**, **Exchange name**, or **Last activity**. Choosing the same field again flips between newest first and oldest first.",
            ],
        },
        {kind: "heading", text: "Opening an Exchange"},
        {
            kind: "paragraph",
            text: "Select an Exchange to see its documents, access, fields, and history. What you can do there depends on your role. See [Managing access and permissions](manage-access). If a tab is empty, the message offers a shortcut to the tab that has your Exchanges.",
        },
    ],
};
