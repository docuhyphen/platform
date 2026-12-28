import type {StoryProfileSlug} from "../../model/storyProfileModels.ts";

export const ENGINE_HEADLINE = "Complete on its own. Connected by design.";

export const storyAutomationCatalog: Readonly<Record<StoryProfileSlug, string>> = {
    general: "Whatever operations decides, your own system hears the outcome and acts on it with the verified details.",
    legal: "Whether counsel files, settles, or asks for more evidence, practice management follows the decision.",
    "real-estate": "Whether the conveyancer proceeds, pauses, or returns the pack, your trust and transfer system knows where it stands.",
    healthcare: "Whether a referral is accepted, redirected, or needs more information, your practice and claims system gets the outcome.",
    accounting: "Whether fieldwork closes or goes back with review points, working papers and billing stay in step.",
    banking: "Whether committee agrees, sets conditions, or declines, core banking receives the outcome and the terms behind it.",
};
