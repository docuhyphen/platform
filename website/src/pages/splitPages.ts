import {lazy} from "react";
import type {ComponentType} from "react";
import {INDUSTRY_PAGES_ENABLED} from "../landing/industryOptions.ts";
import type {PageComponents, PageId} from "../model/pageModels.ts";

type PageLoader = () => Promise<{default: ComponentType}>;

const pageLoaders: Readonly<Record<PageId, PageLoader>> = {
    landing: () => import("./landing-page/LandingPage.tsx").then(({LandingPage}) => ({default: LandingPage})),
    pricing: () => import("./pricing-page/PricingPage.tsx").then(({PricingPage}) => ({default: PricingPage})),
    industries: () => import("./industries-page/IndustriesPage.tsx").then(({IndustriesPage}) => ({default: IndustriesPage})),
    security: () => import("./security-page/SecurityPage.tsx").then(({SecurityPage}) => ({default: SecurityPage})),
    privacyPolicy: () => import("./legal-document-page/PrivacyPolicyPage.tsx").then(({PrivacyPolicyPage}) => ({default: PrivacyPolicyPage})),
    termsOfService: () => import("./legal-document-page/TermsOfServicePage.tsx").then(({TermsOfServicePage}) => ({default: TermsOfServicePage})),
    notFound: () => import("./not-found-page/NotFoundPage.tsx").then(({NotFoundPage}) => ({default: NotFoundPage})),
};

const pageIdsByPath: Readonly<Record<string, PageId>> = {
    "/": "landing",
    "/pricing": "pricing",
    "/security": "security",
    "/privacy-policy": "privacyPolicy",
    "/terms-of-service": "termsOfService",
};

const getPageId = (pathname: string): PageId =>
{
    if (INDUSTRY_PAGES_ENABLED && pathname.startsWith("/industries/")) return "industries";
    return pageIdsByPath[pathname.replace(/\/+$/, "") || "/"] ?? "notFound";
};

export async function loadSplitPages(pathname: string): Promise<PageComponents>
{
    const currentPageId = getPageId(pathname);
    const {default: currentPage} = await pageLoaders[currentPageId]();

    return {
        landing: lazy(pageLoaders.landing),
        pricing: lazy(pageLoaders.pricing),
        industries: lazy(pageLoaders.industries),
        security: lazy(pageLoaders.security),
        privacyPolicy: lazy(pageLoaders.privacyPolicy),
        termsOfService: lazy(pageLoaders.termsOfService),
        notFound: lazy(pageLoaders.notFound),
        [currentPageId]: currentPage,
    };
}
