import type {
    CapabilityId,
    CapabilityItem,
    RealityItem,
    RealityNote,
    RealityTopic,
    WalkthroughNote,
    WalkthroughStep,
    WalkthroughStepId,
} from "../../model/storyProfileModels.ts";
import {capabilityOverviews} from "./storyCapabilityOverviews.ts";

const REALITY_TITLES: readonly (readonly [RealityTopic, string])[] = [
    ["separation", "Documents and decisions live apart"],
    ["boundaries", "Work stalls at company boundaries"],
    ["handoffs", "Decisions wait on manual action"],
    ["proof", "Proof splits across tools"],
];

const WALKTHROUGH_ORDER: readonly WalkthroughStepId[] = ["start", "collect", "decide", "trigger", "record"];

export function createRealityItems(notes: Readonly<Record<RealityTopic, RealityNote>>): readonly RealityItem[]
{
    return REALITY_TITLES.map(([id, title]) => ({id, title, ...notes[id]}));
}

export function createWalkthroughSteps(notes: Readonly<Record<WalkthroughStepId, WalkthroughNote>>): readonly WalkthroughStep[]
{
    return WALKTHROUGH_ORDER.map((id) => ({id, ...notes[id]}));
}

export function createCapabilities(notes: Readonly<Record<CapabilityId, string>>): readonly CapabilityItem[]
{
    return capabilityOverviews.map(({overview, ...capability}) => ({
        ...capability,
        readingParagraphs: [overview, notes[capability.id]],
    }));
}
