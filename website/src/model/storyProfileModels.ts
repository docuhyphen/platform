import type {ReadingEntry} from "./readingPanelModels.ts";
import type {WorkspaceDemoData} from "./workspaceDemoModels.ts";

export type StoryProfileSlug = "general" | "legal" | "real-estate" | "healthcare" | "accounting" | "banking";

export type RealityTopic = "separation" | "boundaries" | "handoffs" | "proof";

export type WalkthroughStepId = "start" | "collect" | "decide" | "trigger" | "record";

export type CapabilityId =
    | "workflow-engine"
    | "api-webhooks"
    | "information-requests"
    | "blueprints-fields"
    | "access-governance"
    | "audit-history";

export interface StoryHero
{
    headline: string;
    unbrokenTerm?: string;
    supportingText: string;
}

export type HeroHeadlineProps = Pick<StoryHero, "headline" | "unbrokenTerm">;

export interface StoryContact
{
    headline: string;
    subheading: string;
}

export interface RealityNote
{
    readingHeading: string;
    readingParagraphs: readonly [string, string];
    exchangeResolution: string;
}

export interface RealityItem extends RealityNote
{
    id: RealityTopic;
    title: string;
}

export interface StoryReality
{
    thesis: readonly [string, string];
    items: readonly RealityItem[];
}

export interface WalkthroughNote
{
    readingHeading: string;
    readingParagraphs: readonly [string, string];
}

export interface WalkthroughStep extends WalkthroughNote
{
    id: WalkthroughStepId;
}

export interface StoryWalkthrough
{
    title: string;
    steps: readonly WalkthroughStep[];
}

export interface CapabilityItem extends ReadingEntry
{
    id: CapabilityId;
    title: string;
    surfaceSummary: string;
}

export interface CapabilityOverview extends Omit<CapabilityItem, "readingParagraphs">
{
    overview: string;
}

export interface StoryEngine
{
    headline: string;
    automationSummary: string;
    capabilities: readonly CapabilityItem[];
}

export interface StoryProfile
{
    slug: StoryProfileSlug;
    label: string;
    headerContextLabel: string;
    hero: StoryHero;
    reality: StoryReality;
    walkthrough: StoryWalkthrough;
    engine: StoryEngine;
    workspaceDemo: WorkspaceDemoData;
    contact: StoryContact;
}

export interface StoryProfileContextValue
{
    activeProfileSlug: StoryProfileSlug;
    activeProfile: StoryProfile;
    selectProfile: (slug: StoryProfileSlug) => void;
}

export interface ProcessCatalogItem
{
    profileSlug: StoryProfileSlug;
    title: string;
    summary: string;
}
