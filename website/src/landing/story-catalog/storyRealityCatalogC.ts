import type {StoryProfileSlug, StoryReality} from "../../model/storyProfileModels.ts";
import {createRealityItems} from "./storyProfileBuilders.ts";

export const storyRealityCatalogC = {
    accounting: {
        thesis: ["The fieldwork is done.", "The file still needs a week of chasing."],
        items: createRealityItems({
            separation: {
                readingHeading: "The evidence and the review never meet",
                readingParagraphs: [
                    "A schedule is saved in the folder. The review comment is in another tool, and the conclusion is on a checklist.",
                    "Before you rely on the number, you check that all three refer to the same version.",
                ],
                exchangeResolution: "Evidence, review points, and conclusions sit side by side in the engagement's Exchange.",
            },
            boundaries: {
                readingHeading: "Your timetable depends on someone else's week",
                readingParagraphs: [
                    "Your team is ready. The client's finance lead has forty requests and is not sure which ones matter today.",
                    "Seniors lose hours each week asking for the same items again.",
                ],
                exchangeResolution: "The client works from one request list with clear owners and due dates.",
            },
            handoffs: {
                readingHeading: "Finished work that has not been billed",
                readingParagraphs: [
                    "The partner is satisfied. Working papers stay open and billing does not know until someone tells them.",
                    "The delay is small on one engagement and expensive over a whole season.",
                ],
                exchangeResolution: "The partner's decision closes fieldwork and tells billing in the same moment.",
            },
            proof: {
                readingHeading: "File review should not be archaeology",
                readingParagraphs: [
                    "A reviewer asks who prepared a schedule and how its review points were resolved. The answer is in three places.",
                    "Your team did the work in the right order and still has to prove it.",
                ],
                exchangeResolution: "The engagement keeps its own ordered record of every action.",
            },
        }),
    },
    banking: {
        thesis: ["The credit decision takes a day.", "Everything around it takes three weeks."],
        items: createRealityItems({
            separation: {
                readingHeading: "The credit file is in two halves",
                readingParagraphs: [
                    "Financials are in the document store. The assessment and conditions are in a separate paper that refers to them.",
                    "When a statement is replaced, nobody is certain the assessment still reflects it.",
                ],
                exchangeResolution: "Evidence, assessment, and decision share one Exchange for the application.",
            },
            boundaries: {
                readingHeading: "The application is waiting outside the bank",
                readingParagraphs: [
                    "Your analyst cannot begin until the ownership records and valuation arrive. The borrower believes everything has been sent.",
                    "The application looks slow, although nobody inside the bank is holding it.",
                ],
                exchangeResolution: "One Information Request shows the borrower exactly what is still needed.",
            },
            handoffs: {
                readingHeading: "Decided, but nothing has happened",
                readingParagraphs: [
                    "Committee has agreed the amount, rate, and conditions. An operations colleague now types them into core banking.",
                    "The customer waits, and each retyped term is a risk you did not need to take.",
                ],
                exchangeResolution: "The decision carries the outcome and terms to core banking, conditions included.",
            },
            proof: {
                readingHeading: "Every review starts with a search",
                readingParagraphs: [
                    "An internal reviewer picks a facility and asks for the evidence behind it. Your team begins looking.",
                    "The decision was sound. Showing how it was reached takes far longer than it should.",
                ],
                exchangeResolution: "The Exchange keeps evidence, conditions, and decisions in one ordered history.",
            },
        }),
    },
} satisfies Partial<Record<StoryProfileSlug, StoryReality>>;
