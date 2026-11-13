import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const auditWorkspaceArticle: HelpArticleDefinition = {
    id: "audit-workspace-overview",
    title: "Audit workspace",
    summary: "Search your organization's audit events, check the record's integrity, and request and verify evidence exports.",
    keywords: ["audit", "events", "evidence", "export", "integrity", "compliance", "log", "verify", "approval", "auditor"],
    audiences: ["organization-admin"],
    plans: ["Business"],
    related: ["role-permission-matrix", "organization-administration-overview", "trusted-organizations-administration"],
    blocks: [
        {
            kind: "paragraph",
            text: "The audit workspace is a searchable record of what happened in your organization: sign-ins, administration changes, Exchanges, documents, workflows, and more. Use it to investigate an event, prove the record has not been altered, and hand evidence to an auditor.",
        },
        {kind: "heading", text: "Open it"},
        {
            kind: "paragraph",
            text: "Open **Settings** > **Organization** > **Audit**. It is available to people with the Owner, Admin, or Auditor role. See [Roles and permissions](role-permission-matrix). It has three sections: **Events**, **Integrity**, and **Exports**.",
        },
        {kind: "heading", text: "Events"},
        {
            kind: "paragraph",
            text: "**Events** lists recorded events, most recent first. Narrow the list with these filters:",
        },
        {
            kind: "list",
            items: [
                "**Categories**: choose one or more categories. Leave it empty to see every category.",
                "**Occurred after** and **Occurred before**: limit the list to a date range.",
            ],
        },
        {
            kind: "paragraph",
            text: "Select an event to see its **Event type**, **Occurred at**, **Actor**, **Target**, and **Reason**. Expand **More info** for the **Outcome**, **Ledger time**, and the **Verification hash** and **Previous verification hash**. Some details can be hidden depending on your access.",
        },
        {kind: "heading", text: "Integrity"},
        {
            kind: "paragraph",
            text: "**Integrity** checks that no recorded event has been changed or removed. It reports **All streams valid** or **Integrity issues found**, and shows what could not be verified for any stream that fails. Select **Refresh** to run the check again.",
        },
        {kind: "heading", text: "Exports"},
        {
            kind: "paragraph",
            text: "**Exports** lists your **Evidence exports** and their status. Exporting is limited to people who can export audit events.",
        },
        {
            kind: "steps",
            items: [
                "Select **Request export**.",
                "Choose **Categories** and a date range with **Occurred after** and **Occurred before**.",
                "Enter a **Purpose**. Add a **Case reference** and **Legal basis** if they apply.",
                "Select **Request export** in the dialog.",
                "If the export needs approval, a different person with approval rights selects **Approve** on it. You cannot approve your own request.",
                "When the export shows **Ready**, select **Download**.",
            ],
        },
        {kind: "heading", text: "Verify a downloaded export"},
        {
            kind: "paragraph",
            text: "The download is a ZIP bundle containing the events in `events.jsonl`, a spreadsheet-friendly `events.csv`, integrity results, a signed manifest, a README, and a verifier named `verify.mjs`. Treat `events.jsonl` as the evidence and `events.csv` as a convenience copy.",
        },
        {
            kind: "steps",
            items: [
                "Get the public key named in the manifest from your system administrator through a channel you trust.",
                "Extract `verify.mjs` from the ZIP and install Node.js if you do not have it.",
                "Run `node verify.mjs bundle.zip trusted-public-key.pem`, using your file names.",
            ],
        },
        {
            kind: "paragraph",
            text: "The verifier fails if any file was changed, added, or removed, or if the signature or event chain does not match.",
        },
    ],
};
