import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const platformTrialsArticle: HelpArticleDefinition = {
    id: "platform-trials",
    title: "Trial requests and trials",
    summary: "Decide trial requests, and start, extend, end, or convert Personal and Business trials.",
    keywords: ["trial", "trial request", "approve trial", "extend trial", "convert to paid", "end trial", "evaluation", "trial notification"],
    audiences: ["app-admin"],
    related: ["platform-organizations-and-subscriptions", "platform-administration-overview", "platform-audit"],
    blocks: [
        {
            kind: "paragraph",
            text: "People request a Personal trial, and organization billing users request a Business trial, from **Billing**. App Admins decide those requests and can also start and manage trials directly.",
        },
        {kind: "heading", text: "Notifications you receive"},
        {
            kind: "paragraph",
            text: "When someone requests a trial, every active App Admin gets an in-app notification, and the earliest effective App Admin also gets an email. Selecting the notification opens **Trial Requests**. Requesters are notified in the app when their request is approved or rejected.",
        },
        {kind: "heading", text: "Decide a request"},
        {
            kind: "steps",
            items: [
                "Open **Platform Administration** > **Trial Requests**.",
                "Use **Request status** to show Pending, Approved, or Rejected requests. The table lists the **Requester**, **Owner**, **Trial**, **Requested** date, and **Status**.",
                "Select **Approve** or **Reject** on a pending request.",
                "To approve, enter **Duration in days**, and for a Business trial **Trial seats**. Rejecting needs only a reason.",
                "Enter a **Decision reason** and confirm.",
            ],
        },
        {
            kind: "paragraph",
            text: "Approving starts the trial. The duration defaults to 14 days for a Personal trial and 30 days with five seats for a Business trial. Deciding a request asks you to confirm your sign-in again.",
        },
        {kind: "heading", text: "Start or extend a trial"},
        {
            kind: "list",
            items: [
                "For an individual, open **User Subscriptions** and select **Start trial** on the user's row. An active trial shows **Extend trial** instead.",
                "For an organization, open its editor in **Organizations** and select **Start Business trial** or **Extend Business trial**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Enter **Duration in days** (and **Trial seats** for a new Business trial), or for an extension the **New trial end**, which must be later than the current end. Add a **Reason**. Start is not offered when the account already has paid billing or is not eligible.",
        },
        {kind: "heading", text: "End or convert a trial"},
        {
            kind: "list",
            items: [
                "**End trial** (**End Business trial** for an organization) stops the trial immediately. A Personal user moves to the Free plan. A Business organization keeps its data and configuration but becomes view only.",
                "**Convert to paid** keeps the plan and makes it active. Choose a **Billing frequency**, a **Paid period end** in the future, and for Business the **Purchased seats**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Both actions need a **Reason** and a fresh sign-in confirmation. The list refreshes afterward to show the new status and period.",
        },
    ],
};
