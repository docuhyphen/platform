import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const notificationPreferencesArticle: HelpArticleDefinition = {
    id: "notification-preferences",
    title: "Notifications and preferences",
    summary: "Choose the theme, document previews, and how you are notified about Exchange and document activity.",
    keywords: ["email alerts", "push", "dark mode", "theme", "browser notifications", "bell", "unread", "settings", "auto preview"],
    audiences: ["everyone"],
    related: ["profile-settings", "exchange-lifecycle", "document-notes-and-comments", "trusted-organizations-administration"],
    blocks: [
        {
            kind: "paragraph",
            text: "Preferences control how DocuHyphen looks and how it tells you about activity. Open **Settings** > **Personal** > **Preferences**. Every change saves immediately, so there is no save button.",
        },
        {kind: "heading", text: "Appearance and previews"},
        {
            kind: "list",
            items: [
                "Under **Appearance**, choose **Light**, **Dark**, or **System default** for the theme.",
                "Turn on **Automatically preview documents** to show the first document in the preview as soon as you open an Exchange.",
            ],
        },
        {kind: "heading", text: "Choose how you are notified"},
        {
            kind: "paragraph",
            text: "Each event has its own **Delivery channels** menu. Select **Email**, **Push**, both, or neither (it then shows **None**).",
        },
        {
            kind: "table",
            columns: ["Event", "When you are notified"],
            rows: [
                ["Exchange initiated", "An Exchange is sent to you, or one you initiate is sent to its recipients."],
                ["Exchange accepted", "A recipient accepts an Exchange you initiated."],
                ["Exchange declined", "A recipient declines an Exchange you initiated."],
                ["Exchange ended", "An Exchange you participate in is ended."],
                ["Document notes and comments", "Someone adds a note or comment to a document in an Exchange you can access."],
                ["Document deleted", "A document is removed from an Exchange you participate in."],
                ["Document added", "A new document is added to an Exchange you participate in."],
                ["Document uploaded", "A file or a new file version is uploaded to a document in an Exchange you participate in."],
            ],
        },
        {
            kind: "paragraph",
            text: "Organization admins receive Trusted Organization notifications regardless of these choices. See [Trusted Organizations](trusted-organizations-administration).",
        },
        {kind: "heading", text: "Browser notifications"},
        {
            kind: "paragraph",
            text: "**Browser notifications** lets this browser show an alert when a Push notification arrives. Select **Enable** and allow the request from your browser. If you blocked it earlier, select **Request again**, or allow notifications in your browser's site settings. The setting applies to this browser only.",
        },
        {kind: "heading", text: "The notification bell"},
        {
            kind: "paragraph",
            text: "The bell in the top bar opens a panel with two tabs, **Notifications** and **Pending approvals**. New items appear while the app is open. Select **Mark all as read** to clear the unread count. Older notifications load as you scroll down. Opening a notified item also marks its notification as read.",
        },
    ],
};
