import type {StoryHero, StoryProfileSlug} from "../../model/storyProfileModels.ts";

export const storyHeroCatalog: Readonly<Record<StoryProfileSlug, StoryHero>> = {
    general: {
        headline: "One Secure Workspace for Every Document-Driven Business Process",
        unbrokenTerm: "Document-Driven",
        supportingText: "Securely exchange documents, automate workflows, and collaborate seamlessly with clients, teams, and partners using configurable workflows built for your business.",
    },
    legal: {
        headline: "Every matter, from first evidence to final decision",
        supportingText: "Gather evidence, record what counsel decides, and update practice management from one controlled Exchange for each matter.",
    },
    "real-estate": {
        headline: "Every property transfer, from compliance pack to settlement",
        supportingText: "Bring buyers, sellers, and conveyancers into one Exchange, then act on the conveyancer's decision without retyping a figure.",
    },
    healthcare: {
        headline: "Every referral, from clinical records to authorization",
        supportingText: "Collect records and consent, support the clinical decision, and pass the outcome on from one controlled Exchange.",
    },
    accounting: {
        headline: "Every engagement, from first request to final opinion",
        supportingText: "Request client evidence, resolve review points, and close the engagement from one organized Exchange.",
    },
    banking: {
        headline: "Every facility, from application to disbursement",
        supportingText: "Collect borrower evidence, record what credit committee decides, and update core banking from one controlled Exchange.",
    },
};
