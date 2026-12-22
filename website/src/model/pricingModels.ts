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

export type PricingPlan = {
    name: string;
    description: string;
    annualPrice: string;
    monthlyPrice: string;
    annualDetail: string;
    monthlyDetail: string;
    cadence: string;
};
