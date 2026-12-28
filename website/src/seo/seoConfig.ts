import {INDUSTRY_PAGE_LINKS, INDUSTRY_PAGES_ENABLED} from "../landing/industryOptions.ts";
import type {RouteSeo, RouteSeoInput} from "../model/seoModels.ts";

export const SITE_URL = "https://www.docuhyphen.com";
export const SOCIAL_IMAGE_PATH = "/social/docuhyphen-social-card.webp";

export const INDEXABLE_ROUTES: readonly string[] = [
    "/",
    "/security",
    "/privacy-policy",
    "/terms-of-service",
    ...(INDUSTRY_PAGES_ENABLED ? INDUSTRY_PAGE_LINKS.map(({to}) => to) : []),
];

export const PRERENDERED_ROUTES: readonly string[] = [
    ...INDEXABLE_ROUTES,
    "/pricing",
    "/404",
];

function defineRoute(input: RouteSeoInput): RouteSeo
{
    return {
        ...input,
        openGraphTitle: input.title,
        openGraphDescription: input.description,
        openGraphPath: input.canonicalPath,
        openGraphImagePath: SOCIAL_IMAGE_PATH,
        twitterCard: "summary_large_image",
        twitterTitle: input.title,
        twitterDescription: input.description,
        twitterImagePath: SOCIAL_IMAGE_PATH,
    };
}

const routeSeoByPath: Readonly<Record<string, RouteSeo>> = {
    "/": defineRoute({
        path: "/",
        title: "Document-Driven Process Execution | DocuHyphen",
        description: "Run document-driven business processes end to end: collect evidence, route decisions, trigger webhooks, and keep one audit history.",
        canonicalPath: "/",
        robots: "index,follow",
        pageType: "home",
    }),
    "/security": defineRoute({
        path: "/security",
        title: "Document Security and Trust | DocuHyphen",
        description: "Learn how DocuHyphen supports controlled document access, protected storage, and traceable activity for sensitive Exchanges.",
        canonicalPath: "/security",
        robots: "index,follow",
        pageType: "webpage",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Security", path: "/security"}],
    }),
    "/pricing": defineRoute({
        path: "/pricing",
        title: "DocuHyphen Pricing | Free, Personal and Business Plans",
        description: "Compare DocuHyphen Free, Personal and Business plans with simple South African rand pricing and unlimited external recipients.",
        canonicalPath: "/pricing",
        robots: "index,follow",
        pageType: "pricing",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Pricing", path: "/pricing"}],
    }),
    "/privacy-policy": defineRoute({
        path: "/privacy-policy",
        title: "Privacy Policy | DocuHyphen",
        description: "Read how DocuHyphen collects, uses, protects, retains, and shares personal information.",
        canonicalPath: "/privacy-policy",
        robots: "index,follow",
        pageType: "webpage",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Privacy Policy", path: "/privacy-policy"}],
    }),
    "/terms-of-service": defineRoute({
        path: "/terms-of-service",
        title: "Terms of Service | DocuHyphen",
        description: "Read the terms that govern access to and use of the DocuHyphen document Exchange platform.",
        canonicalPath: "/terms-of-service",
        robots: "index,follow",
        pageType: "webpage",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Terms of Service", path: "/terms-of-service"}],
    }),
    "/industries/real-estate": defineRoute({
        path: "/industries/real-estate",
        title: "Secure Property Document Exchanges | DocuHyphen",
        description: "Collect property, identity, lease, and transaction documents in a secure, traceable workspace for real estate teams.",
        canonicalPath: "/industries/real-estate",
        robots: "index,follow",
        pageType: "industry",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Industries", path: "/#beyond-one-process"}, {name: "Real Estate", path: "/industries/real-estate"}],
    }),
    "/industries/legal": defineRoute({
        path: "/industries/legal",
        title: "Secure Document Exchanges for Law Firms | DocuHyphen",
        description: "Help law firms collect, review, share, and audit confidential matter documents in controlled client Exchanges.",
        canonicalPath: "/industries/legal",
        robots: "index,follow",
        pageType: "industry",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Industries", path: "/#beyond-one-process"}, {name: "Legal", path: "/industries/legal"}],
    }),
    "/industries/healthcare": defineRoute({
        path: "/industries/healthcare",
        title: "Secure Healthcare Document Exchanges | DocuHyphen",
        description: "Request and share sensitive patient, referral, consent, and claim documents through traceable healthcare workflows.",
        canonicalPath: "/industries/healthcare",
        robots: "index,follow",
        pageType: "industry",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Industries", path: "/#beyond-one-process"}, {name: "Healthcare", path: "/industries/healthcare"}],
    }),
    "/industries/accounting": defineRoute({
        path: "/industries/accounting",
        title: "Client Document Collection for Accounting Firms | DocuHyphen",
        description: "Collect, organize, review, and track client financial records in one controlled workspace per accounting engagement.",
        canonicalPath: "/industries/accounting",
        robots: "index,follow",
        pageType: "industry",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Industries", path: "/#beyond-one-process"}, {name: "Accounting", path: "/industries/accounting"}],
    }),
    "/industries/banking": defineRoute({
        path: "/industries/banking",
        title: "Secure Lending Document Workflows | DocuHyphen",
        description: "Collect and review borrower, lending, and KYC documents with controlled access and traceable banking workflows.",
        canonicalPath: "/industries/banking",
        robots: "index,follow",
        pageType: "industry",
        breadcrumbs: [{name: "Home", path: "/"}, {name: "Industries", path: "/#beyond-one-process"}, {name: "Banking", path: "/industries/banking"}],
    }),
};

export const NOT_FOUND_SEO = defineRoute({
    path: "/404",
    title: "Page Not Found | DocuHyphen",
    description: "The requested DocuHyphen page could not be found.",
    canonicalPath: "/404",
    robots: "noindex,nofollow",
    pageType: "not-found",
});

export function normalizePath(pathname: string): string
{
    if (pathname === "/") return pathname;
    return pathname.replace(/\/+$/, "");
}

export function getRouteSeo(pathname: string): RouteSeo
{
    const metadata = routeSeoByPath[normalizePath(pathname)];
    if (!metadata || (metadata.pageType === "industry" && !INDUSTRY_PAGES_ENABLED)) return NOT_FOUND_SEO;
    return metadata;
}

export function absoluteUrl(path: string): string
{
    return new URL(path, SITE_URL).toString();
}
