import type {StoryProfileSlug, StoryReality} from "../../model/storyProfileModels.ts";
import {createRealityItems} from "./storyProfileBuilders.ts";

export const storyRealityCatalogA = {
    general: {
        thesis: ["Your process is one thing.", "Your tools treat it as five."],
        items: createRealityItems({
            separation: {
                readingHeading: "The file is here. The decision is somewhere else.",
                readingParagraphs: [
                    "You open the agreement in one system and the decision about it in another. Neither one tells you whether the version that was decided on is the version you are looking at.",
                    "So you ask around. Someone checks, someone confirms, and the work pauses while two tools are compared by hand.",
                ],
                exchangeResolution: "The document, what was decided about it, and its current status sit together in one Exchange.",
            },
            boundaries: {
                readingHeading: "Your process stops at your front door",
                readingParagraphs: [
                    "Inside your organization the steps are clear. Then you need a certificate from a supplier or an answer from a client, and the work leaves the system you manage it in.",
                    "You no longer know whether they have seen the request, what they have sent, or what is still missing until you ask.",
                ],
                exchangeResolution: "Outside parties work inside the same Exchange through an Information Request, with no account to set up.",
            },
            handoffs: {
                readingHeading: "Decided on Tuesday, acted on by Friday",
                readingParagraphs: [
                    "The decision is made, but nothing happens until a person opens the next system and types the details in again.",
                    "Every retyped value is a chance for a wrong number, and every day of waiting looks like a delay in your process.",
                ],
                exchangeResolution: "The decision sends a webhook with the outcome and verified fields, so the next system acts straight away.",
            },
            proof: {
                readingHeading: "Proving it takes longer than doing it",
                readingParagraphs: [
                    "When someone asks how a decision was reached, you gather files from one place, dates from another, and names from memory.",
                    "The work was done properly. You just cannot show it without an afternoon of reconstruction.",
                ],
                exchangeResolution: "Every upload, field change, decision, and webhook is recorded in the Exchange as it happens.",
            },
        }),
    },
    legal: {
        thesis: ["The matter is one story.", "Your evidence is scattered across five places."],
        items: createRealityItems({
            separation: {
                readingHeading: "Which version did counsel rely on?",
                readingParagraphs: [
                    "You have the exhibit, and you know counsel reviewed it. What you do not have is one place that shows both facts about the same version.",
                    "Before anything is filed, an associate checks the bundle against notes and conversations to be sure.",
                ],
                exchangeResolution: "Each exhibit carries its review and its outcome inside the matter's Exchange.",
            },
            boundaries: {
                readingHeading: "Discovery waits on people outside the firm",
                readingParagraphs: [
                    "Your team knows exactly which statements and exhibits are needed. The client has a different understanding of what is still outstanding.",
                    "Days pass before anyone notices that one signed statement never arrived.",
                ],
                exchangeResolution: "An Information Request gives the client one list, and you see each item land.",
            },
            handoffs: {
                readingHeading: "Decided, but the matter has not moved",
                readingParagraphs: [
                    "The lead partner makes the call. The matter status, filing set, and deadlines all wait for someone to update them.",
                    "If that update is missed, a document can still change after the decision that relied on it.",
                ],
                exchangeResolution: "The decision reaches practice management straight away, with the bundle it was based on.",
            },
            proof: {
                readingHeading: "Showing the chain of events",
                readingParagraphs: [
                    "When a disclosure is challenged, you need to show when each item arrived, who handled it, and what was decided.",
                    "Reconstructing that from several systems takes hours you would rather spend on the argument.",
                ],
                exchangeResolution: "The matter's Exchange holds one ordered history you can read or export.",
            },
        }),
    },
} satisfies Partial<Record<StoryProfileSlug, StoryReality>>;
