import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const manageAccessArticle: HelpArticleDefinition = {
    id: "manage-access",
    title: "Managing access and permissions",
    summary: "Choose each person's role, add people, set document permissions, and control how recipients sign in.",
    keywords: ["roles", "permissions", "constraints", "add person", "participant", "watermark", "viewer", "editor", "access code", "sign in", "replace recipient"],
    audiences: ["everyone"],
    related: ["starting-an-exchange", "role-permission-matrix", "exchange-lifecycle"],
    blocks: [
        {
            kind: "paragraph",
            text: "Every person on an Exchange has a role that decides what they can do. The owner is the person who started the Exchange and can change who has access. Select **Manage access** in the Exchange header to open the access dialog.",
        },
        {kind: "heading", text: "Roles"},
        {
            kind: "table",
            columns: ["Role", "View documents", "Download", "Comment", "Add or change documents"],
            rows: [
                ["Owner", "Yes", "Yes", "Yes", "Yes, and manage access, end, rescind, and delete"],
                ["Editor", "Yes", "Yes", "Yes", "Yes"],
                ["Reviewer", "Yes", "Yes", "Yes", "No"],
                ["Signer", "Yes", "Yes", "No", "No"],
                ["Commenter", "Yes", "No", "Yes", "No"],
                ["Viewer", "Yes", "No", "No", "No"],
                ["Participant", "Yes", "No", "No", "No"],
            ],
        },
        {
            kind: "note",
            text: "DocuHyphen does not create electronic signatures. The Signer role gives read and download access only.",
        },
        {
            kind: "paragraph",
            text: "Exchange-wide document permissions, described below, also apply to people who are not the owner. The Owner role cannot be assigned or removed.",
        },
        {kind: "heading", text: "Constraints"},
        {
            kind: "paragraph",
            text: "Constraints narrow what a **Viewer** or **Participant** can do. They require a Personal or Business plan.",
        },
        {
            kind: "list",
            items: [
                "**No bulk document download** stops ZIP downloads. Documents can still be previewed.",
                "**No reshare** stops the person from sharing the Exchange with others.",
                "**Watermark** overlays a watermark on document previews.",
                "**Require MFA** requires multi-factor sign in before the person can open documents.",
            ],
        },
        {kind: "heading", text: "Access and permissions tab"},
        {
            kind: "steps",
            items: [
                "Open **Manage access** and select **Access & permissions**.",
                "Select **Add person**.",
                "Enter a name or a complete email address, choose an **Access role**, and choose any **Access constraints**.",
                "Save your changes.",
            ],
        },
        {
            kind: "paragraph",
            text: "If the email does not belong to an account, DocuHyphen sends an invitation and keeps the access attached to that email once the person signs up. To add a verified member or a published group of a Trusted Organization, choose **Trusted Organization** instead. That person or group is pending until they accept the invitation in **Requests**, and declining affects only that invitation. See [Responding to an Exchange](responding-to-an-exchange).",
        },
        {kind: "heading", text: "Document permissions"},
        {
            kind: "paragraph",
            text: "On the **Access & permissions** tab, expand **Document permissions** to see these options.",
        },
        {
            kind: "list",
            items: [
                "**Allow document additions**: people with a suitable role can add documents.",
                "**Allow document deletions**: they can remove documents.",
                "**Allow document download**: they can download documents and the ZIP file.",
                "**Allow document update**: they can edit document details.",
                "**Allow document upload**: they can upload files to existing documents.",
            ],
        },
        {kind: "heading", text: "Exchange settings tab"},
        {
            kind: "list",
            items: [
                "**Require recipient sign in**: when on, the recipient must sign in with an account. When off, a recipient without an account can use the emailed link and a one-time access code.",
                "**Resend invitation** and **Send access code**: available when sign in is not required. They email the recipient a fresh link or code.",
                "**No-auth access expires after (days)**: how long verified access lasts, from 1 to 30 days. After that, the recipient needs a new code.",
            ],
        },
        {kind: "heading", text: "Summary tab"},
        {
            kind: "paragraph",
            text: "**Summary** lists **People in this Exchange**: the requester, the **Primary recipient**, and any other participants. Free keeps one primary recipient. Personal and Business can add participants. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Replacing a pending primary recipient"},
        {
            kind: "paragraph",
            text: "While the Exchange is **Pending**, the owner can select **Replace recipient** on the primary recipient card when the invitation can no longer be accepted. Enter the **Person email**, choose an **Access role**, and select **Verify trusted person**, or choose a published group. The replacement must be a member or group of a Trusted Organization. This is not possible once the primary recipient has accepted.",
        },
    ],
};
