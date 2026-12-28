import type {StoryProfileSlug, StoryReality} from "../../model/storyProfileModels.ts";
import {createRealityItems} from "./storyProfileBuilders.ts";

export const storyRealityCatalogB = {
    "real-estate": {
        thesis: ["The sale is agreed.", "The paperwork is in five different hands."],
        items: createRealityItems({
            separation: {
                readingHeading: "The pack and the checks do not match up",
                readingParagraphs: [
                    "You have the signed agreement and most of the certificates. Whether each one has been checked lives on someone's own list.",
                    "The conveyancer asks if the pack is complete, and nobody can answer without going through it again.",
                ],
                exchangeResolution: "Each document in the Exchange shows whether it is in, accepted, or needs another look.",
            },
            boundaries: {
                readingHeading: "Everyone is waiting for everyone",
                readingParagraphs: [
                    "The buyer thinks the seller is late. The seller thinks the agent has everything. The bank has not been told that its letter is needed.",
                    "You spend the day finding out where things stand rather than moving them forward.",
                ],
                exchangeResolution: "Every party has their own list in the same Exchange, so the open item is obvious.",
            },
            handoffs: {
                readingHeading: "The last step is the most delicate one",
                readingParagraphs: [
                    "The decision is made and settlement can go ahead. First, someone copies amounts and references into another system.",
                    "This is the worst moment in the transfer for a typing mistake.",
                ],
                exchangeResolution: "The decision carries verified settlement figures to your trust and transfer system.",
            },
            proof: {
                readingHeading: "Months later, someone asks",
                readingParagraphs: [
                    "A query arrives after registration. You need the certificate, the date it was accepted, and the name of the person who decided.",
                    "The answers exist, but they are spread between the agent, the attorney, and an archive folder.",
                ],
                exchangeResolution: "The transfer keeps one complete history from first document to settlement.",
            },
        }),
    },
    healthcare: {
        thesis: ["The patient is ready for the next step.", "The records are still catching up."],
        items: createRealityItems({
            separation: {
                readingHeading: "The record and the decision are apart",
                readingParagraphs: [
                    "The reviewer needs recent results, the referral letter, and consent. Each one lives in a different place.",
                    "The decision waits while someone collects the pieces, even when the clinical answer is clear.",
                ],
                exchangeResolution: "Records, consent, and the clinical decision stay together in one Exchange.",
            },
            boundaries: {
                readingHeading: "The missing result is always somewhere else",
                readingParagraphs: [
                    "You have asked the referring practice for results and the patient for consent. You cannot see whether either has responded.",
                    "Your coordinator spends the morning on the phone to find out.",
                ],
                exchangeResolution: "Each provider and patient responds to a clear request, and you see what is outstanding.",
            },
            handoffs: {
                readingHeading: "Decided, but the patient is still waiting",
                readingParagraphs: [
                    "The reviewer has decided. The outcome still has to be captured before anyone can act on it.",
                    "The patient waits for an administrative step rather than a clinical one.",
                ],
                exchangeResolution: "The clinical decision reaches your practice and claims system as soon as it is made.",
            },
            proof: {
                readingHeading: "Who saw this, and who agreed?",
                readingParagraphs: [
                    "A patient or auditor asks who opened a record and on what basis it was shared.",
                    "You need a precise answer, and it should not depend on anyone's recollection.",
                ],
                exchangeResolution: "Every view, consent, and decision is recorded against the referral.",
            },
        }),
    },
} satisfies Partial<Record<StoryProfileSlug, StoryReality>>;
