import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const deviceSessionsArticle: HelpArticleDefinition = {
    id: "device-sessions",
    title: "Device sessions",
    summary: "See where you are signed in, end sessions on other devices, and what the session expiry warning means.",
    keywords: ["sign out", "revoke", "devices", "logged in", "session timeout", "inactivity", "expired session", "security"],
    audiences: ["everyone"],
    related: ["profile-settings", "linked-accounts", "session-policy"],
    blocks: [
        {
            kind: "paragraph",
            text: "Device sessions lists each place you are signed in or have signed in. Use it to end a session you do not recognize or no longer need. Open **Settings** > **Personal** > **Device sessions**.",
        },
        {kind: "heading", text: "Review your sessions"},
        {
            kind: "paragraph",
            text: "The table shows each session's **Device**, **IP Address**, **Last Active**, **Created**, **Expires**, and **Status**. Your current session carries the **This device** badge. Other sessions are **Active**, **Revoked**, or **Expired**. Active sessions are listed first, and ended sessions stay visible so you can review them.",
        },
        {kind: "heading", text: "End a session"},
        {
            kind: "list",
            items: [
                "Select **Revoke** on another device's row to end that session immediately.",
                "Select **Sign out** on your current row to end this session.",
                "Select **Sign out of all devices** to end every active session and confirm in the dialog.",
                "Select **Delete** on an ended session to remove its row from your history. End an active session first.",
            ],
        },
        {kind: "heading", text: "Session expiry warning"},
        {
            kind: "paragraph",
            text: "A dialog titled **Your session is about to expire** appears shortly before your session ends and counts down the seconds. Your organization's [Session policy](session-policy) sets the limits.",
        },
        {
            kind: "list",
            items: [
                "If you have been inactive, select **Continue session** to stay signed in.",
                "If the session reached its maximum duration, it cannot be extended. Save your work before you sign in again.",
                "Select **Sign out** to end the session now.",
                "When the countdown reaches zero, you are signed out automatically.",
            ],
        },
    ],
};
