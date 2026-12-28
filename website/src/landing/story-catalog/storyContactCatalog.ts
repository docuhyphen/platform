import type {StoryContact, StoryProfileSlug} from "../../model/storyProfileModels.ts";

export const storyContactCatalog: Readonly<Record<StoryProfileSlug, StoryContact>> = {
    general: {
        headline: "Bring one process. We will map it live.",
        subheading: "Pick the process that causes the most chasing. We will build it as an Exchange while you watch.",
    },
    legal: {
        headline: "Bring one matter type. We will map it live.",
        subheading: "Show us how evidence reaches counsel today. We will build that path as an Exchange while you watch.",
    },
    "real-estate": {
        headline: "Bring one transfer. We will map it live.",
        subheading: "Show us what a compliance pack looks like today. We will build it as an Exchange while you watch.",
    },
    healthcare: {
        headline: "Bring one referral path. We will map it live.",
        subheading: "Show us how a referral reaches authorization today. We will build it as an Exchange while you watch.",
    },
    accounting: {
        headline: "Bring one engagement. We will map it live.",
        subheading: "Show us your evidence request list. We will build it as an Exchange while you watch.",
    },
    banking: {
        headline: "Bring one lending product. We will map it live.",
        subheading: "Show us how an application reaches committee today. We will build it as an Exchange while you watch.",
    },
};
