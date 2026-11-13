import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const sessionPolicyArticle: HelpArticleDefinition = {
    id: "session-policy",
    title: "Session policy",
    summary: "Review and tighten how long organization members stay signed in.",
    keywords: ["session", "timeout", "inactivity", "idle", "token", "sign out", "security", "session length", "renewal"],
    audiences: ["organization-admin"],
    related: ["idp-setup-guide", "device-sessions", "organization-administration-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "The session policy decides how long members stay signed in and when they must sign in again. Use it to match your organization's security requirements.",
        },
        {kind: "heading", text: "Where to find it"},
        {
            kind: "paragraph",
            text: "Open **Settings** > **Organization** > **Administration** > **Security**. The top of the page shows the policy that currently applies, with the range each value may take. Below it, one card per configured identity provider lets you change that provider's values. A card is read-only while its provider is **Inactive**.",
        },
        {kind: "heading", text: "Settings"},
        {
            kind: "table",
            columns: ["Setting", "What it controls"],
            rows: [
                ["Access token lifetime", "How long short-lived access lasts before it renews automatically while the session is valid."],
                ["Session renewal window", "How long an active session can keep renewing its access."],
                ["Maximum session lifetime", "The longest a session can last after sign-in, even if the person stays active."],
                ["Inactivity timeout", "How long a session can sit without activity before it ends."],
            ],
        },
        {kind: "heading", text: "Change the policy"},
        {
            kind: "steps",
            items: [
                "Open the **Security** tab.",
                "On the provider's card, enter new values. The allowed range for each is shown on the page.",
                "Select **Save**. Select **Reset** to discard your edits.",
            ],
        },
        {
            kind: "paragraph",
            text: "If several providers are active, the strictest value of each setting applies.",
        },
        {kind: "heading", text: "What members see"},
        {
            kind: "paragraph",
            text: "One minute before the inactivity timeout, members see a warning and can continue working to stay signed in. After a timeout they are signed out and see why on the sign-in page. Members can review their own sign-ins in [Device sessions](device-sessions). To set up providers, see [Single sign-on setup](idp-setup-guide).",
        },
    ],
};
