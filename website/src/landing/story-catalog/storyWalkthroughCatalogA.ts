import type {StoryProfileSlug, StoryWalkthrough} from "../../model/storyProfileModels.ts";
import {createWalkthroughSteps} from "./storyProfileBuilders.ts";

export const storyWalkthroughCatalogA = {
    general: {
        title: "Run one process from intake to completion.",
        steps: createWalkthroughSteps({
            start: {
                readingHeading: "Begin with the process already set up",
                readingParagraphs: [
                    "You choose the onboarding Blueprint and enter the partner's name. The Exchange opens with the right document list, Business Fields, and participants.",
                    "The next number in your sequence is assigned for you, so ONB-0482 means the same thing to everyone.",
                ],
            },
            collect: {
                readingHeading: "Let the partner bring their part",
                readingParagraphs: [
                    "The partner sees six clear items and a due date. They upload certificates and answer questions without creating an account.",
                    "You accept what is right and return what is not, with the reason attached to that item.",
                ],
            },
            decide: {
                readingHeading: "More than a yes or no",
                readingParagraphs: [
                    "The workflow reads the fields you captured and picks the correct path. A higher-risk partner gets an extra review before operations decides.",
                    "An item can be accepted, accepted with an exception, or returned for changes. The reason stays with the decision.",
                ],
            },
            trigger: {
                readingHeading: "The next system starts by itself",
                readingParagraphs: [
                    "The moment operations decides, your system receives the outcome and the partner's details exactly as they were verified.",
                    "You can see the delivery and its response in the Exchange, so there is no need to check whether it went through.",
                ],
            },
            record: {
                readingHeading: "Finished means provable",
                readingParagraphs: [
                    "The completed Exchange keeps the documents, the final field values, and each decision with its time and author.",
                    "When a question comes up next year, you open ONB-0482 and read the answer.",
                ],
            },
        }),
    },
    legal: {
        title: "Run a matter from first evidence to final decision.",
        steps: createWalkthroughSteps({
            start: {
                readingHeading: "Every matter opens the same way",
                readingParagraphs: [
                    "You select the pre-trial Blueprint and enter the matter details. The evidence index, participants, and decision path are there from the first minute.",
                    "Associates spend their time on the evidence rather than on setting up folders.",
                ],
            },
            collect: {
                readingHeading: "The client knows exactly what you need",
                readingParagraphs: [
                    "Your client sees each statement and exhibit you have asked for and uploads it against that line.",
                    "Anything unsigned or incomplete goes back with a note, and the rest of the list keeps moving.",
                ],
            },
            decide: {
                readingHeading: "Decide with the evidence in view",
                readingParagraphs: [
                    "The lead partner opens one bundle with every exhibit verified and any open question already resolved.",
                    "Whatever is decided is recorded against that exact set of documents, with the reason.",
                ],
            },
            trigger: {
                readingHeading: "The matter moves when the partner decides",
                readingParagraphs: [
                    "Practice management receives the matter number the outcome, and the bundle references as soon as the decision is made.",
                    "Nobody has to remember to lock the filing set or change the status.",
                ],
            },
            record: {
                readingHeading: "A record you can stand behind",
                readingParagraphs: [
                    "Each exhibit shows when it arrived, who reviewed it, and which decision relied on it.",
                    "If a disclosure is questioned, you export the history rather than rebuild it.",
                ],
            },
        }),
    },
} satisfies Partial<Record<StoryProfileSlug, StoryWalkthrough>>;
