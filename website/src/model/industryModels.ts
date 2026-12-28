import type {StoryProfileSlug} from "./storyProfileModels.ts";
import type {WorkspaceDemoData} from "./workspaceDemoModels.ts";

export type IndustrySlug = StoryProfileSlug;

export type IndustryPageSlug = Exclude<IndustrySlug, "general">;

export type IndustryOption = {
    label: string;
    shortLabel: string;
    headerContextLabel: string;
    slug: IndustrySlug;
};

export type IndustryPageLink = {
    label: string;
    slug: IndustryPageSlug;
    to: string;
};

export type IndustriesContent = {
    name: string;
    headline: string;
    blurb: string;
    useCases: {title: string; body: string}[];
    benefits: string[];
};

export interface IndustriesPageHeroProps
{
    data: IndustriesContent;
    workspaceDemo: WorkspaceDemoData;
}

export interface IndustriesPageDetailsProps
{
    data: IndustriesContent;
}
