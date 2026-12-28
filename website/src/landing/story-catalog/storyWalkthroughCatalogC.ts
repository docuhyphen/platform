import type {StoryProfileSlug, StoryWalkthrough} from "../../model/storyProfileModels.ts";
import {createWalkthroughSteps} from "./storyProfileBuilders.ts";

export const storyWalkthroughCatalogC = {
    accounting: {
        title: "Run an engagement from request list to final opinion.",
        steps: createWalkthroughSteps({
            start: {
                readingHeading: "Pick up where last year finished",
                readingParagraphs: [
                    "You select the audit Blueprint and enter the client and year-end. The request list and review levels are already set.",
                    "Your seniors begin with fieldwork rather than with a blank checklist.",
                ],
            },
            collect: {
                readingHeading: "One list for the whole client team",
                readingParagraphs: [
                    "Each request has an owner on the client's side and a due date. They can see what is late without being told.",
                    "You accept or return each schedule, and the reason stays with the item.",
                ],
            },
            decide: {
                readingHeading: "Review in the right order",
                readingParagraphs: [
                    "Balances over your threshold pass through a manager first. The partner receives a file with every point resolved or explained.",
                    "Each conclusion is tied to the evidence it was based on.",
                ],
            },
            trigger: {
                readingHeading: "Finished work gets billed",
                readingParagraphs: [
                    "Working papers close and billing receives the milestone with the engagement reference.",
                    "Nobody has to send a message to say the audit is done.",
                ],
            },
            record: {
                readingHeading: "Ready for file review",
                readingParagraphs: [
                    "Every schedule shows who prepared it, who reviewed it, and when it was signed.",
                    "File review starts with the answers already in place.",
                ],
            },
        }),
    },
    banking: {
        title: "Run a facility application from intake to disbursement.",
        steps: createWalkthroughSteps({
            start: {
                readingHeading: "A complete application from the first day",
                readingParagraphs: [
                    "You choose the product and enter the borrower. The Exchange opens with the KYC list, facility fields, and decision path for that product.",
                    "Relationship managers no longer keep their own versions of the checklist.",
                ],
            },
            collect: {
                readingHeading: "The borrower sees what is outstanding",
                readingParagraphs: [
                    "The borrower and guarantors each respond from a secure link, with every item described in plain language.",
                    "Your analyst verifies as items arrive, so credit review can begin the day the last one lands.",
                ],
            },
            decide: {
                readingHeading: "Committee gets a complete file",
                readingParagraphs: [
                    "The amount decides who needs to weigh in. Committee members see verified evidence and the assessment together.",
                    "Each member's decision is recorded, and the application moves on when enough members have decided.",
                ],
            },
            trigger: {
                readingHeading: "From decision to action, without retyping",
                readingParagraphs: [
                    "Core banking receives the amount, term, and security references as committee decided them.",
                    "The customer hears the outcome sooner, and nobody captures the terms a second time.",
                ],
            },
            record: {
                readingHeading: "The credit file answers for itself",
                readingParagraphs: [
                    "Reviewers can follow the application from first document to disbursement without asking your team.",
                    "Conditions and decisions stay beside the evidence they rely on.",
                ],
            },
        }),
    },
} satisfies Partial<Record<StoryProfileSlug, StoryWalkthrough>>;
