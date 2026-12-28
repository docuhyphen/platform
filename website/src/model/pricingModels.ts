import type {ReactElement} from "react";

export type PricingTier = {
    name: string;
    price: string;
    cadence: string;
    bestFor: string;
    blurb: string;
    bullets: string[];
    cta: string;
    featured?: boolean;
};

export type BillingFrequency = "annual" | "monthly";

export type PlanId = "free" | "personal" | "business";

export interface PricingPlan
{
    id: PlanId;
    name: string;
    description: string;
    annualPrice: string;
    monthlyPrice: string;
    annualDetail: string;
    monthlyDetail: string;
    cadence: string;
    highlightsTitle: string;
    highlights: readonly string[];
}

export interface PricingTeaserCardProps
{
    tier: PricingTier;
}

export interface PricingFeature
{
    label: string;
    values: Readonly<Record<PlanId, string>>;
}

export interface PricingFeatureGroup
{
    id: string;
    title: string;
    features: readonly PricingFeature[];
}

export interface PricingFeatureValueProps
{
    id: string;
    value: string;
}

export interface PricingPlanCardProps
{
    plan: PricingPlan;
    billingFrequency: BillingFrequency;
    action: ReactElement;
}

export interface PricingFeatureTableProps
{
    group: PricingFeatureGroup;
    selectedPlanId: PlanId;
}
