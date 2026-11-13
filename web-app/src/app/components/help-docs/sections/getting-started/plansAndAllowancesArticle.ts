import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const plansAndAllowancesArticle: HelpArticleDefinition = {
    id: "plans-and-allowances",
    title: "Plans and allowances",
    summary: "What the Free, Personal, and Business plans include, and the limits that apply to Exchanges and Information Requests.",
    keywords: ["pricing", "free plan", "personal plan", "business plan", "upgrade", "limits", "quota", "trial", "features by plan", "storage"],
    audiences: ["everyone"],
    related: ["billing", "workspaces", "faq", "key-concepts"],
    blocks: [
        {
            kind: "paragraph",
            text: "Your plan decides which features you can use and how much you can do. Individuals are on Free or Personal. Organizations hold only the Business plan. To see your plan, open **Settings** > **Personal** > **Billing**, or **Settings** > **Organization** > **Billing** in an organization. See [Billing and trials](billing).",
        },
        {kind: "heading", text: "What each plan includes"},
        {
            kind: "table",
            columns: ["Feature", "Free", "Personal", "Business"],
            rows: [
                ["Create Exchanges and comment on documents", "Yes", "Yes", "Yes"],
                ["Additional participants on an Exchange", "No", "Yes", "Yes"],
                ["Access constraints when managing access", "No", "Yes", "Yes"],
                ["Document version history", "No", "Yes", "Yes"],
                ["[Blueprints](blueprint-overview)", "No", "Yes", "Yes"],
                ["[Document Library](document-library-overview)", "No", "Yes", "Yes"],
                ["[Variables and sequences](variables-overview)", "No", "Yes", "Yes"],
                ["[Information Requests](information-requests-overview)", "No", "Yes", "Yes"],
                ["[Workflows](workflow-overview) and [communications](communications-overview)", "No", "No", "Yes"],
                ["Business [fields and schemas](fields-overview)", "No", "No", "Yes"],
                ["Organization administration, audit, and sign-in integrations", "No", "No", "Yes"],
            ],
        },
        {
            kind: "paragraph",
            text: "Sequences are available only inside an organization. A feature your plan does not include is hidden from the **Settings** menu or shown with an upgrade message.",
        },
        {kind: "heading", text: "Exchange allowances"},
        {
            kind: "table",
            columns: ["Plan", "New Exchanges", "Open at once"],
            rows: [
                ["Free", "5 per calendar month", "3"],
                ["Personal", "No count limit", "No count limit"],
                ["Business", "No count limit", "No count limit"],
            ],
        },
        {
            kind: "paragraph",
            text: "Pending and Active Exchanges count as open. Your Free count resets at the start of each calendar month, and the **Billing** page shows the reset date.",
        },
        {kind: "heading", text: "Information Request allowances"},
        {
            kind: "table",
            columns: ["Allowance", "Personal", "Business"],
            rows: [
                ["Open requests at a time, drafts included", "25", "No limit"],
                ["People answering or reviewing per request", "10", "100"],
                ["Evidence files per request", "100", "200"],
                ["Evidence size per request", "250 MiB", "500 MiB"],
                ["Evidence across all your requests", "5 GiB", "100 GiB"],
            ],
        },
        {
            kind: "paragraph",
            text: "A request keeps the allowances it was issued with, even if the plan changes later. Free does not include Information Requests.",
        },
        {kind: "heading", text: "Seats and trials"},
        {
            kind: "paragraph",
            text: "Free and Personal include one seat. Business seats are purchased for the organization. You can request a Personal or Business trial from **Billing** when you are eligible. See [Billing and trials](billing).",
        },
    ],
};
