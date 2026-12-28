import type {ProcessCatalogItem} from "../../model/storyProfileModels.ts";

export const processCatalog: readonly ProcessCatalogItem[] = [
    {profileSlug: "general", title: "Partner & vendor onboarding", summary: "Collect certificates and decide who you work with."},
    {profileSlug: "banking", title: "Commercial lending", summary: "Assemble the credit file and decide on what terms to lend."},
    {profileSlug: "real-estate", title: "Property transfers", summary: "Check the compliance pack and decide when to settle."},
    {profileSlug: "legal", title: "Legal matters", summary: "Gather evidence and decide how the matter proceeds."},
    {profileSlug: "accounting", title: "Audit engagements", summary: "Request evidence and resolve every review point."},
    {profileSlug: "healthcare", title: "Healthcare referrals & claims", summary: "Bring records together and decide the right next step."},
];
