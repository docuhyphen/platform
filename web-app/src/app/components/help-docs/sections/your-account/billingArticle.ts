import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const billingArticle: HelpArticleDefinition = {
    id: "billing",
    title: "Billing and trials",
    summary: "See your current plan and usage, and request a Personal or Business trial.",
    keywords: ["subscription", "upgrade", "trial", "seats", "usage", "invoice", "payment", "pricing", "plan"],
    audiences: ["everyone"],
    related: ["plans-and-allowances", "workspaces", "faq", "key-concepts"],
    blocks: [
        {
            kind: "paragraph",
            text: "Billing shows which plan you are on and how much of its allowance you have used. It is also where you ask for a trial of the next plan up. Paid billing management is not available yet.",
        },
        {kind: "heading", text: "Where to find it"},
        {
            kind: "list",
            items: [
                "Without an organization, open **Settings** > **Personal** > **Billing**.",
                "In an organization, open **Settings** > **Organization** > **Billing**. Only people whose role allows managing organization billing see it.",
            ],
        },
        {kind: "heading", text: "What the page shows"},
        {
            kind: "list",
            items: [
                "The plan name and its status, with the owner, billing frequency, and the date the current period ends.",
                "On Free, **Exchanges this month** and **Open Exchanges** against their limits. See [Plans and allowances](plans-and-allowances).",
                "For an organization, **Active seats** against the seats purchased.",
                "On plans that include Information Requests, the allowances for open requests, people, evidence files, and evidence size.",
                "**Compare plans and features**, a link to the pricing comparison on the DocuHyphen website.",
            ],
        },
        {
            kind: "paragraph",
            text: "Invoice History, Payment Methods, and Compliance & Audit are shown as coming soon. They do not do anything yet.",
        },
        {kind: "heading", text: "Request a trial"},
        {
            kind: "steps",
            items: [
                "Open **Billing**.",
                "Select **Request Personal trial** on a personal account, or **Request Business trial** in an organization. The button appears only when you are eligible; otherwise the page says why not.",
                "Wait for an App Administrator to review it. The page shows that your request is awaiting review, and shows the reason if it was declined.",
            ],
        },
        {
            kind: "paragraph",
            text: "While a trial runs, the plan is labeled as a trial and shows its end date and the days remaining. When a Personal trial ends, you return to Free. After a Business trial ends, your organization's Business data stays readable but cannot be changed.",
        },
    ],
};
