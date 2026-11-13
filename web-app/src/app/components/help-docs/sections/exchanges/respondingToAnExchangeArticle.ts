import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const respondingToAnExchangeArticle: HelpArticleDefinition = {
    id: "responding-to-an-exchange",
    title: "Responding to an Exchange",
    summary: "Accept or decline an Exchange you were sent, with or without a DocuHyphen account.",
    keywords: ["accept", "decline", "reject", "invitation", "access code", "email link", "no account", "group", "resend", "incoming"],
    audiences: ["everyone", "respondent"],
    related: ["request-access", "request-submission", "request-evidence"],
    blocks: [
        {
            kind: "paragraph",
            text: "When someone sends you an Exchange, it waits as **Pending** until you accept or decline it. Accepting makes it **Active** so you can work on its documents. Declining returns it to the sender as **Rejected**.",
        },
        {kind: "heading", text: "If you have an account"},
        {
            kind: "steps",
            items: [
                "Sign in and open **Requests**, then select **Incoming**.",
                "Select the Exchange to review who sent it, its message, and the documents requested or already shared.",
                "Select **Accept** to continue, or **Decline**.",
                "If you decline, you can enter a reason. Then select **Confirm Decline**.",
            ],
        },
        {
            kind: "paragraph",
            text: "When the Exchange was sent to a group, a group Owner or Manager decides for the group. Other members cannot accept or decline it.",
        },
        {kind: "heading", text: "Invitations to join as a participant"},
        {
            kind: "paragraph",
            text: "A Trusted Organization participant invitation appears under **Requests** as a **Trusted participant invitation**. Select **Accept access** to join, or **Decline**. Declining affects only your invitation, not the Exchange. Until you accept, you have no access to it.",
        },
        {kind: "heading", text: "If you have no account"},
        {
            kind: "steps",
            items: [
                "Open the link in the email you received.",
                "Enter the verification code from that email, in **Access code** or the code boxes shown.",
                "Review the Exchange, then select **Accept** or **Decline**. A decline needs a reason of at least 10 characters.",
                "After accepting, view documents or provide files. You do not need an account to do this.",
            ],
        },
        {
            kind: "paragraph",
            text: "Your verified access lasts a set number of days, 7 by default, and the page shows how many. When it runs out you see **Access verification required**. Ask the person who sent the Exchange to resend an access code, then enter the new code on that page.",
        },
        {
            kind: "note",
            text: "If the sender later requires sign in, the link no longer works without an account. Sign in and reopen the Exchange from **Requests**.",
        },
        {kind: "heading", text: "If something is missing"},
        {
            kind: "list",
            items: [
                "If the email or code never arrived, ask the sender to resend the invitation and access code.",
                "If a code is invalid or expired, ask for a new one.",
                "Questions about what you are asked to provide go to the sender. For answering an Information Request, see [Opening a request from an access link](request-access).",
            ],
        },
    ],
};
