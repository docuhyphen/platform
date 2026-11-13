import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestAccessArticle: HelpArticleDefinition = {
    id: "request-access",
    title: "Opening a request from an access link",
    summary: "Verify the link you were sent, understand how long you stay verified, and link the request to your account.",
    keywords: ["access link", "verification code", "verify", "no account", "expired link", "incomplete link", "protected questions", "link account"],
    audiences: ["everyone", "respondent"],
    group: "Responding",
    related: ["request-submission", "request-evidence", "responding-to-an-exchange"],
    blocks: [
        {
            kind: "paragraph",
            text: "You can answer an Information Request without an account by using the access link the requester sent you. If you have an account, you can sign in instead. Both open the same request with the same questions and actions.",
        },
        {kind: "heading", text: "Verify the link"},
        {
            kind: "steps",
            items: [
                "Open the link you were sent.",
                "Select **Send verification code**. The code goes to the contact address the link was sent to.",
                "Enter the code in **Verification code** and select **Verify**.",
            ],
        },
        {
            kind: "paragraph",
            text: "You stay verified in that browser tab for up to 24 hours, or until the link expires if that comes first. A forwarded link does not carry your verification: whoever opens it must verify with their own code. When your verification ends, the page asks you to verify again, and answers you have not saved are kept in the tab.",
        },
        {
            kind: "paragraph",
            text: "If the page says **This link is incomplete**, open the link you were sent again, in full. A bookmark or a shortened address will not work.",
        },
        {
            kind: "paragraph",
            text: "Too many wrong codes pause verification for a while. Wait and try again later. If the link has expired, ask the requester for a new one.",
        },
        {kind: "heading", text: "Protected questions"},
        {
            kind: "paragraph",
            text: "Some questions are protected and stay open for only 15 minutes after you verify. When that time passes, the page hides them, saves your other answers, and tells you how many are hidden. Select **Send verification code**, enter the new code, and select **Verify** to see them again. If you are signed in, select **Verify again** and confirm with your account; that lasts 5 minutes.",
        },
        {kind: "heading", text: "Link the request to your account"},
        {
            kind: "paragraph",
            text: "If you have an account with the same email address the request was sent to, you can move the request to it.",
        },
        {
            kind: "steps",
            items: [
                "Verify the access link.",
                "Select **Link to my account**. If you are not signed in, select **Sign in**, which opens a new tab, and sign in there.",
                "Back on the request, select **I have signed in**.",
            ],
        },
        {
            kind: "paragraph",
            text: "The request then opens in your signed-in workspace. From then on you sign in to respond, and the access link no longer works for the parts you linked. Linking is refused when the email addresses differ, when the part is already linked to another account, or while changes to the request are paused.",
        },
        {kind: "heading", text: "Requests assigned to a group"},
        {
            kind: "paragraph",
            text: "When a request is assigned to a group, only the group's current members can answer for it. If you are removed from the group, you can no longer act for that request.",
        },
        {kind: "heading", text: "When a request cannot be opened"},
        {
            kind: "paragraph",
            text: "If your access was removed, the request finished, or the Exchange now requires recipients to sign in, the page says why and nothing more can be changed. Answers you have not saved stay in the tab. Select **Try again** once you can open the request again.",
        },
        {
            kind: "note",
            text: "A request that has finished or whose Exchange has ended no longer sends new verification codes.",
        },
    ],
};
