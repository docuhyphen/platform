export type IndustrySlug = "legal" | "real-estate" | "healthcare" | "accounting" | "banking" | "other";

export type IndustryOption = {
    label: string;
    slug: IndustrySlug;
};

export interface IndustryPersona
{
    name: string;
    email: string;
    organization: string;
    organizationShortName: string;
    initials: string;
}

export interface IndustryExchangeExample
{
    title: string;
    summary: string;
    updated: string;
}

export interface IndustryDocumentExample
{
    title: string;
    previewSrc: string;
}

export interface IndustryExperience
{
    slug: string;
    title: string;
    outcome: string;
    persona: IndustryPersona;
    exchanges: readonly IndustryExchangeExample[];
    documentLabels: readonly string[];
    document: IndustryDocumentExample;
}

export type IndustryHeroClassName =
    | "heroSlate"
    | "heroNavy"
    | "heroTeal"
    | "heroIndigo"
    | "heroAzure";

export type IndustriesContent = {
    name: string;
    headline: string;
    blurb: string;
    heroClassName: IndustryHeroClassName;
    useCases: {title: string; body: string}[];
    benefits: string[];
};
