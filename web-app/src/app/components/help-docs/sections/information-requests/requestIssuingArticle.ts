import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestIssuingArticle: HelpArticleDefinition = {
    id: "request-issuing",
    title: "Issuing and following up a request",
    summary: "Preview and issue a request, share access links, handle ending the Exchange, and create follow-ups.",
    keywords: ["issue", "preview", "access link", "recurring", "supplement", "refresh", "cancel", "supersede", "replace", "follow-up"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    related: ["request-creating", "request-due-dates", "request-access", "request-review"],
    blocks: [
        {
            kind: "paragraph",
            text: "Once a draft request has its parties and a Decision Maker, you issue it so they can respond. After that you can share access links, schedule follow-ups, and cancel or replace the request if needed. All of this happens on the request's page.",
        },
        {kind: "heading", text: "Preview and issue"},
        {
            kind: "steps",
            items: [
                "Select **Preview as recipient** and pick a party in **Preview for** to see the questions that person will be asked.",
                "Select **Issue** to open the request to its parties.",
            ],
        },
        {
            kind: "paragraph",
            text: "Issuing is refused when a party is tied to a suspended or ineligible trusted relationship, or when a party could not answer a field it is asked for. Answers are accepted only once the Exchange is Active.",
        },
        {kind: "heading", text: "Share access links"},
        {
            kind: "paragraph",
            text: "A person added only by email, with no account, opens the request with an access link. People who sign in do not need one.",
        },
        {
            kind: "steps",
            items: [
                "On the party's row, select **Create link**.",
                "Select **Copy link** and send it to the person yourself. The link is shown once, and DocuHyphen does not send it.",
            ],
        },
        {
            kind: "list",
            items: [
                "A link is valid for 30 days and can be verified 25 times. An expired link offers only **Revoke link**.",
                "**Resend link** creates a new link, and the earlier one stops working.",
                "**Revoke link** ends a link immediately.",
                "**Create link** is offered only on Exchanges that do not require recipients to sign in. On an Exchange that does, the person must already be a recipient and responds with their account.",
            ],
        },
        {kind: "heading", text: "Ending the Exchange"},
        {
            kind: "paragraph",
            text: "While **Must finish before the Exchange can end** is on, the Exchange cannot end until the request finishes. When it is off, ending the Exchange offers to cancel the request if it is still open. You can change this setting until the request finishes, except while its label is **Changes paused**. See [Ending or rescinding an Exchange](ending-and-rescinding).",
        },
        {kind: "heading", text: "Follow-up requests"},
        {
            kind: "list",
            items: [
                "Recurring schedule: choose **Repeat every**, a **Unit**, **First due**, and optionally **Stop after**. You can set it on a draft. Once the request is issued, select **Create the next request** when it is time.",
                "**Request a supplement** asks for more on a submitted response, with a reason chosen from a list.",
                "**Expiry refreshes**: choose a requested document whose expiry date is captured and how many days before expiry to ask again, then select **Add refresh rule**. Each document takes one rule. The refresh is created automatically, or you can select **Refresh now** once it is due.",
            ],
        },
        {
            kind: "paragraph",
            text: "A refresh rule or schedule cannot be changed or removed once added. Follow-ups, supplements, and refreshes are new requests. They are available only while the owner's plan allows new requests and the Exchange has not stopped, and not after the original request is cancelled or replaced.",
        },
        {kind: "heading", text: "Cancel and replace"},
        {
            kind: "list",
            items: [
                "**Cancel request** ends a request that is not finished, with a reason chosen from a list. Respondents can no longer answer it and its access links stop working. The history is kept.",
                "**Supersede** replaces a draft or issued request with another unfinished request on the same Exchange that you also manage. The replaced request shows as superseded and keeps its history.",
            ],
        },
        {
            kind: "paragraph",
            text: "Both remain available while a request is **Stopped**, and neither while it is **Changes paused**. A **Read only** draft can be cancelled but not replaced. See [Information Requests overview](information-requests-overview) for the labels.",
        },
    ],
};
