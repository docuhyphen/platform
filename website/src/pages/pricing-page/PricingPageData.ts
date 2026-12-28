import type {QuestionItem} from "../../model/pageSectionModels.ts";
import type {PricingFeatureGroup, PricingPlan} from "../../model/pricingModels.ts";

export const pricingPlans: readonly PricingPlan[] = [
    {
        id: "free",
        name: "Free",
        description: "For the occasional Exchange.",
        annualPrice: "R0",
        monthlyPrice: "R0",
        annualDetail: "Free forever",
        monthlyDetail: "Free forever",
        cadence: "",
        highlightsTitle: "Includes:",
        highlights: ["5 new Exchanges a month", "3 active at a time", "Clients respond without an account"],
    },
    {
        id: "personal",
        name: "Personal",
        description: "For work you repeat.",
        annualPrice: "R149",
        monthlyPrice: "R179",
        annualDetail: "R1,788 billed annually",
        monthlyDetail: "Billed monthly",
        cadence: "/month",
        highlightsTitle: "Everything in Free, plus:",
        highlights: ["Unlimited Exchanges*", "Information Requests", "Blueprints and Document Library", "Watermarks and access limits"],
    },
    {
        id: "business",
        name: "Business",
        description: "For teams that decide together.",
        annualPrice: "R291",
        monthlyPrice: "R349",
        annualDetail: "R3,490 per seat, billed annually",
        monthlyDetail: "Billed monthly per active seat",
        cadence: "/seat/month",
        highlightsTitle: "Everything in Personal, plus:",
        highlights: ["Workflow automation", "Business Fields and shared libraries", "Audit workspace and exports", "SSO, SCIM and webhooks"],
    },
];

export const pricingFeatureGroups: readonly PricingFeatureGroup[] = [
    {
        id: "exchanges",
        title: "Exchanges and people",
        features: [
            {label: "Subscription owner", values: {free: "Individual", personal: "Individual", business: "Registered organization"}},
            {label: "Paid seats", values: {free: "One included user", personal: "One user", business: "Each active organization member"}},
            {label: "External recipients", values: {free: "Unlimited", personal: "Unlimited", business: "Unlimited"}},
            {label: "No-account client access", values: {free: "Included", personal: "Included", business: "Included with organization policy controls"}},
            {label: "New Exchanges", values: {free: "5 per month", personal: "Unlimited*", business: "Unlimited*"}},
            {label: "Active Exchanges", values: {free: "Up to 3", personal: "Unlimited*", business: "Unlimited*"}},
            {label: "Participants", values: {free: "Primary recipient", personal: "Multiple participants", business: "Members, groups and external parties"}},
        ],
    },
    {
        id: "documents",
        title: "Documents and reuse",
        features: [
            {label: "Storage", values: {free: "Unlimited*", personal: "Unlimited*", business: "Unlimited*"}},
            {label: "Shared document comments", values: {free: "Included", personal: "Included", business: "Included"}},
            {label: "Document version history", values: {free: "Not included", personal: "Included", business: "Included"}},
            {label: "Blueprints", values: {free: "Not included", personal: "Personal and platform", business: "Personal, organization and platform"}},
            {label: "Document Library", values: {free: "Not included", personal: "Personal library", business: "Personal and shared organization libraries"}},
            {label: "Variables and sequences", values: {free: "Not included", personal: "Personal", business: "Personal and organization"}},
            {label: "Business Fields and schemas", values: {free: "Not included", personal: "Not included", business: "Included"}},
        ],
    },
    {
        id: "requests",
        title: "Information Requests",
        features: [
            {label: "Information Requests", values: {free: "Respond to requests shared with you", personal: "Included", business: "Included with organization Templates"}},
            {label: "Open at a time", values: {free: "Not included", personal: "Up to 25", business: "Unlimited*"}},
            {label: "Parties per request", values: {free: "Not included", personal: "Up to 10", business: "Up to 100"}},
            {label: "Evidence per request", values: {free: "Not included", personal: "100 files, 250 MiB", business: "200 files, 500 MiB"}},
            {label: "Evidence across requests", values: {free: "Not included", personal: "5 GiB", business: "100 GiB per organization"}},
        ],
    },
    {
        id: "control",
        title: "Automation, control and support",
        features: [
            {label: "Workflow automation", values: {free: "Not included", personal: "Coming soon", business: "Decisions, conditions, actions and escalations"}},
            {label: "Access controls", values: {free: "Basic permissions", personal: "Roles, restrictions, watermarking and MFA", business: "Roles, restrictions, policies and internal notes"}},
            {label: "Organization administration", values: {free: "Not included", personal: "Not included", business: "Roles, groups, member policies and shared content"}},
            {label: "Audit and governance", values: {free: "Basic Exchange activity", personal: "Extended Exchange activity", business: "Audit workspace, exports, retention and integrity"}},
            {label: "Identity and integrations", values: {free: "Not included", personal: "Not included", business: "SSO, SCIM, registered applications and webhooks"}},
            {label: "Support", values: {free: "Self-service help", personal: "Email support", business: "Priority support"}},
        ],
    },
];

export const pricingQuestions: readonly QuestionItem[] = [
    {
        id: "clients",
        question: "Do my clients need to pay or sign up?",
        answer: "No. People outside your organization can complete an Exchange without an account, and they never count as seats.",
    },
    {
        id: "seats",
        question: "What counts as a Business seat?",
        answer: "Each active member of your organization is one paid seat.",
    },
    {
        id: "trial",
        question: "Can I try a paid plan first?",
        answer: "Yes. Start on Free, then request a Personal or Business trial from the Billing page. We review each request.",
    },
    {
        id: "automation",
        question: "Which plan includes workflows and reminders?",
        answer: "Business. Reminders run inside a workflow, so they are not part of Free or Personal today.",
    },
    {
        id: "tax",
        question: "Do prices include VAT?",
        answer: "Prices are in South African rand and include 15% VAT where DocuHyphen is required to charge it.",
    },
];
