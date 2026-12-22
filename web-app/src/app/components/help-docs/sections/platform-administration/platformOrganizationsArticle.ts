import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const platformOrganizationsArticle: HelpArticleDefinition = {
    id: "platform-organizations-and-subscriptions",
    title: "Organizations and subscriptions",
    summary: "Review and correct organization accounts and individual subscriptions, including seats and feature overrides.",
    keywords: ["subscription", "seats", "plan", "tier", "feature override", "entitlement", "grace period", "billing status", "account", "verified"],
    audiences: ["app-admin"],
    related: ["platform-administration-overview", "platform-trials", "platform-audit"],
    blocks: [
        {
            kind: "paragraph",
            text: "Use the **Organizations** and **User subscriptions** sections of **Platform Administration** to look up an account, check its plan and seat usage, and correct it when something is wrong. See [Platform Administration overview](platform-administration-overview) for how to get there.",
        },
        {kind: "heading", text: "Organizations"},
        {
            kind: "paragraph",
            text: "Search by **Name or registration number**, and narrow the list with **Account status** and **Tier code**. Each row shows the organization, whether it is **Active** and **Verified**, its **Tier**, and **Usage** as active seats out of purchased seats.",
        },
        {
            kind: "steps",
            items: [
                "Select **Edit account** on the organization.",
                "Change the account's **Active** and **Verified** switches, **Subscription status**, **Billing frequency**, current period dates, **Grace period end**, **Purchased seats**, or feature overrides.",
                "Enter a **Change reason**. It is required.",
                "Select **Save**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Organizations hold the Business plan only. Leave **Purchased seats** blank to leave the organization uncapped until you assign capacity. Looking up or editing an account does not open the organization's own settings or reveal its members.",
        },
        {kind: "heading", text: "User subscriptions"},
        {
            kind: "paragraph",
            text: "Search registered users with **Search registered users**. Each row shows the user's **Plan**, **Status**, and **Period end**. Select **Edit** to correct the plan (Free or Personal), status, billing frequency, current period, or grace period, and enter a **Change reason**. Business cannot be assigned to an individual.",
        },
        {kind: "heading", text: "Feature overrides"},
        {
            kind: "paragraph",
            text: "In an editor, choose features under **Features**. Turn on **Enabled** for a feature to grant it although the plan leaves it out, or turn it off to withhold it although the plan includes it. Remove an override to return the feature to what the plan says.",
        },
        {kind: "heading", text: "Subscription statuses"},
        {
            kind: "table",
            columns: ["Status", "What members can do"],
            rows: [
                ["**Trialing**", "Make changes until the trial period ends."],
                ["**Active**", "Use everything the plan includes."],
                ["**Past due**", "Make changes through the grace period."],
                ["**Suspended**", "View only."],
                ["**Cancelled**", "Make changes until the paid-through period ends, then view only."],
            ],
        },
        {
            kind: "paragraph",
            text: "Existing data stays visible in every status. To start, extend, end, or convert a trial, see [Trial requests and trials](platform-trials). Every change is recorded in [Platform audit](platform-audit).",
        },
    ],
};
