import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const recordPreservationArticle: HelpArticleDefinition = {
    id: "record-preservation",
    title: "Record preservation, retention, and disposal",
    summary: "Place holds on Information Request records, set how long finished requests are kept, and handle privacy requests.",
    keywords: ["legal hold", "retention", "disposal", "delete", "privacy request", "restriction", "gdpr", "erasure", "member leaves"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Operations and records",
    related: ["request-operations", "request-operations-records", "audit-workspace-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "Record preservation keeps finished Information Requests for as long as they must be kept and then disposes of them. Select **Record preservation** on the **Information Request operations** page to open it.",
        },
        {kind: "heading", text: "Who can use it"},
        {
            kind: "paragraph",
            text: "You always manage the records of your personal requests. In an organization, reading the page needs audit read access, placing and releasing holds needs legal hold management, and publishing retention needs retention management. Organization Owners and Administrators have all three. See [Roles and permissions](role-permission-matrix). Switching workspace shows only that workspace's holds, schedule, and disposals.",
        },
        {kind: "heading", text: "Preservation holds"},
        {
            kind: "paragraph",
            text: "A hold stops a record from being disposed of. Select **Place hold** on a request's row in the [Operations queue](request-operations), or on its Records tab, then enter a **Reason**, an optional **Case reference**, and what it **Covers**: the request only, or the request, its descendants, and the records it refers to. A hold takes effect at once. A hold on a request's Exchange, owner, or subject also protects it when that hold covers descendants.",
        },
        {
            kind: "list",
            items: [
                "**Change scope** switches what an active hold covers, with a reason.",
                "**Release** lifts only that hold and needs a reason.",
                "**History** lists every placement, scope change, and release with who made it, when, and why.",
                "Select **Include released holds** to see holds that are no longer active.",
            ],
        },
        {
            kind: "paragraph",
            text: "Only people who can read this page see a hold's reason, case reference, and who placed it. Others see what it covers and since when.",
        },
        {kind: "heading", text: "Retention schedule"},
        {
            kind: "paragraph",
            text: "The schedule sets how many days a finished request is kept (**Keep at least (days)**) and, optionally, after how many days it is disposed of automatically (**Dispose after (days, optional)**). A request is finished once it is closed, cancelled, superseded, or expired. Select **Publish new version** to save a change. The latest version applies. Without a schedule, or without a disposal age, finished requests are kept. The disposal age cannot be shorter than the minimum.",
        },
        {kind: "heading", text: "Disposal"},
        {
            kind: "paragraph",
            text: "A finished request is disposed of once its disposal age has passed and none of these applies:",
        },
        {
            kind: "list",
            items: [
                "A hold covers it.",
                "Its owner's account is suspended. Disposal waits until the suspension is lifted.",
                "A live record still depends on it, such as a follow-up request, a carried-forward answer, or a reused fact. A follow-up is disposed of before the request it replaced.",
            ],
        },
        {
            kind: "paragraph",
            text: "Disposal deletes the request's files, records, access links, and sessions, and leaves a record that counts what was removed. The Disposals list shows each disposal's progress and what it deleted or kept. An interrupted disposal continues where it stopped.",
        },
        {kind: "heading", text: "Privacy requests"},
        {
            kind: "paragraph",
            text: "On the **Privacy** tab of **Information Request operations**, people who manage privacy record access, export, restriction, and deletion requests about a subject.",
        },
        {
            kind: "list",
            items: [
                "Access or export: produces a verified record of every request about the subject. Select **Download record** to save it.",
                "Restriction: stops accepted facts about the subject from being promoted or offered for reuse until you lift it with a short reason.",
                "Deletion: disposes of every finished request about the subject. Requests still open are kept. If any finished request is held, inside its minimum retention, or needed by another record, the deletion is refused and nothing about the subject is deleted.",
                "Correction: recorded from the request's page. It adds an audited revision of a submitted answer without changing the submission.",
            ],
        },
        {kind: "heading", text: "When a member leaves"},
        {
            kind: "paragraph",
            text: "When someone is removed from an organization, the request roles they hold on the organization's requests stay assigned to them unless the platform is configured to revoke them. Requests owned by other organizations are never changed.",
        },
    ],
};
