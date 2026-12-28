import type {StoryProfileSlug, StoryWalkthrough} from "../../model/storyProfileModels.ts";
import {createWalkthroughSteps} from "./storyProfileBuilders.ts";

export const storyWalkthroughCatalogB = {
    "real-estate": {
        title: "Run a transfer from compliance pack to settlement.",
        steps: createWalkthroughSteps({
            start: {
                readingHeading: "Start with the pack already laid out",
                readingParagraphs: [
                    "You enter the property and the parties. The Exchange opens with the agreement, certificates, and clearances you always need.",
                    "Buyer, seller, and agent are added with the access that suits each of them.",
                ],
            },
            collect: {
                readingHeading: "Each party has one clear list",
                readingParagraphs: [
                    "The buyer supplies identity and funding documents. The seller supplies title and clearance certificates.",
                    "Neither has to see the other's private information, and you see both lists together.",
                ],
            },
            decide: {
                readingHeading: "One decision on a complete pack",
                readingParagraphs: [
                    "The conveyancer is asked only when every certificate has been verified, so there is no half-finished pack to work through.",
                    "If something needs attention, it returns to the right party with a reason.",
                ],
            },
            trigger: {
                readingHeading: "Settlement without retyping",
                readingParagraphs: [
                    "Your trust and transfer system receives the property reference, amounts, and document references as they were verified.",
                    "The delivery is confirmed in the Exchange, where everyone who needs to know can see it.",
                ],
            },
            record: {
                readingHeading: "The whole transfer in one place",
                readingParagraphs: [
                    "Certificates, decisions, and the settlement instruction stay together after registration.",
                    "A question about PRP-114 takes a minute to answer.",
                ],
            },
        }),
    },
    healthcare: {
        title: "Run a referral from records to authorization.",
        steps: createWalkthroughSteps({
            start: {
                readingHeading: "A complete referral from the start",
                readingParagraphs: [
                    "You pick the specialty and enter the case details. The Exchange opens with the records and consent that specialty needs.",
                    "Your coordinator can see from the first minute what must be collected.",
                ],
            },
            collect: {
                readingHeading: "Records arrive where they are needed",
                readingParagraphs: [
                    "The practice uploads results and the patient confirms consent, each from their own secure link.",
                    "Your coordinator verifies each item and can see at a glance what is still outstanding.",
                ],
            },
            decide: {
                readingHeading: "The reviewer sees the full picture",
                readingParagraphs: [
                    "Results, history, and consent are open beside the decision, so the reviewer can decide, or say exactly what else is needed.",
                    "An urgent case is escalated automatically when it has waited too long.",
                ],
            },
            trigger: {
                readingHeading: "The patient hears sooner",
                readingParagraphs: [
                    "Your system receives the case reference and the outcome as soon as review is complete.",
                    "The team can book, redirect, or follow up without waiting for someone to capture the decision.",
                ],
            },
            record: {
                readingHeading: "Clear answers about sensitive records",
                readingParagraphs: [
                    "Access, consent, and decisions are recorded with a name and a time.",
                    "When a patient or auditor asks, you can answer from the referral itself.",
                ],
            },
        }),
    },
} satisfies Partial<Record<StoryProfileSlug, StoryWalkthrough>>;
