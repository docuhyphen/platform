import type {StoryProfile, StoryProfileSlug} from "../../model/storyProfileModels.ts";
import {INDUSTRY_OPTIONS} from "../industryOptions.ts";
import {ENGINE_HEADLINE, storyAutomationCatalog} from "./storyAutomationCatalog.ts";
import {storyCapabilityCatalog} from "./storyCapabilityCatalog.ts";
import {storyContactCatalog} from "./storyContactCatalog.ts";
import {storyHeroCatalog} from "./storyHeroCatalog.ts";
import {createCapabilities} from "./storyProfileBuilders.ts";
import {storyRealityCatalogA} from "./storyRealityCatalogA.ts";
import {storyRealityCatalogB} from "./storyRealityCatalogB.ts";
import {storyRealityCatalogC} from "./storyRealityCatalogC.ts";
import {storyWalkthroughCatalogA} from "./storyWalkthroughCatalogA.ts";
import {storyWalkthroughCatalogB} from "./storyWalkthroughCatalogB.ts";
import {storyWalkthroughCatalogC} from "./storyWalkthroughCatalogC.ts";
import {storyWorkspaceCatalogA} from "./storyWorkspaceCatalogA.ts";
import {storyWorkspaceCatalogB} from "./storyWorkspaceCatalogB.ts";

const realityCatalog = {...storyRealityCatalogA, ...storyRealityCatalogB, ...storyRealityCatalogC};
const walkthroughCatalog = {...storyWalkthroughCatalogA, ...storyWalkthroughCatalogB, ...storyWalkthroughCatalogC};
const workspaceCatalog = {...storyWorkspaceCatalogA, ...storyWorkspaceCatalogB};

const optionBySlug = Object.fromEntries(
    INDUSTRY_OPTIONS.map((option) => [option.slug, option]),
);

function createStoryProfile(slug: StoryProfileSlug): StoryProfile
{
    return {
        slug,
        label: optionBySlug[slug].label,
        headerContextLabel: optionBySlug[slug].headerContextLabel,
        hero: storyHeroCatalog[slug],
        reality: realityCatalog[slug],
        walkthrough: walkthroughCatalog[slug],
        engine: {
            headline: ENGINE_HEADLINE,
            automationSummary: storyAutomationCatalog[slug],
            capabilities: createCapabilities(storyCapabilityCatalog[slug]),
        },
        workspaceDemo: workspaceCatalog[slug],
        contact: storyContactCatalog[slug],
    };
}

export const storyProfileCatalog: Readonly<Record<StoryProfileSlug, StoryProfile>> = {
    general: createStoryProfile("general"),
    legal: createStoryProfile("legal"),
    "real-estate": createStoryProfile("real-estate"),
    healthcare: createStoryProfile("healthcare"),
    accounting: createStoryProfile("accounting"),
    banking: createStoryProfile("banking"),
};
