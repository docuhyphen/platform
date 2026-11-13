import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const platformAuditArticle: HelpArticleDefinition = {
    id: "platform-audit",
    title: "Platform audit",
    summary: "Search platform-level audit events, check their integrity, and export evidence.",
    keywords: ["audit", "platform audit", "events", "integrity", "export", "evidence", "engagement", "compliance"],
    audiences: ["app-admin"],
    related: ["platform-administration-overview", "platform-organizations-and-subscriptions", "platform-trials"],
    blocks: [
        {
            kind: "paragraph",
            text: "Platform audit is the record of platform-level activity, such as App Admin changes and subscription corrections. Use it to see who changed what, and to hand evidence to an auditor.",
        },
        {kind: "heading", text: "Open it"},
        {
            kind: "paragraph",
            text: "Select **Platform Audit** in the top bar. It is shown to people who can read platform audit events. It always covers the whole platform, even if you also have an active organization.",
        },
        {kind: "heading", text: "Events"},
        {
            kind: "paragraph",
            text: "**Events** lists recorded events, most recent first. Filter by **Categories** and by **Occurred after** and **Occurred before**. Select an event to see its **Event type**, **Occurred at**, **Actor**, **Target**, and **Reason**, with more under **More info**.",
        },
        {
            kind: "note",
            text: "Platform audit hides customer content: names of documents and workflows, free-form reasons, and message bodies do not appear.",
        },
        {kind: "heading", text: "Sensitive details"},
        {
            kind: "paragraph",
            text: "Reading events that belong to organizations can require an approved audit engagement that covers the organization, event categories, and dates you need. Sensitive reads can also ask you to confirm your sign-in again. Without them, details such as the actor, target, and reason stay hidden.",
        },
        {kind: "heading", text: "Integrity"},
        {
            kind: "paragraph",
            text: "**Integrity** checks that no recorded event has been changed or removed. It reports **All streams valid** or **Integrity issues found**. Select **Refresh** to check again.",
        },
        {kind: "heading", text: "Exports"},
        {
            kind: "steps",
            items: [
                "Open **Exports** and select **Request export**.",
                "Choose **Categories** and a date range, then enter a **Purpose**. Add a **Case reference** and **Legal basis** if they apply.",
                "If the export needs approval, a different person who can approve exports selects **Approve**.",
                "When it shows **Ready**, select **Download**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Each download is a ZIP bundle that includes a verifier named `verify.mjs`. Get the public key named in the manifest from your system administrator through a trusted channel, then run `node verify.mjs bundle.zip trusted-public-key.pem` with your file names. It fails if any file was changed or the signature does not match.",
        },
    ],
};
