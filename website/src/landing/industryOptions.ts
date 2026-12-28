import type {IndustryOption, IndustryPageLink, IndustryPageSlug, IndustrySlug} from "../model/industryModels.ts";

export const DEFAULT_INDUSTRY_SLUG: IndustrySlug = "general";
export const INDUSTRY_PAGES_ENABLED: boolean = false;
export const INDUSTRY_STORAGE_KEY = "dh_selected_industry";

export const INDUSTRY_OPTIONS: readonly IndustryOption[] = [
    {label: "All industries", shortLabel: "All industries", headerContextLabel: "All industries", slug: "general"},
    {label: "Law Firms & Legal Practices", shortLabel: "Legal", headerContextLabel: "for Legal", slug: "legal"},
    {label: "Real Estate & Property Management", shortLabel: "Real Estate", headerContextLabel: "for Real Estate", slug: "real-estate"},
    {label: "Healthcare & Medical Practices", shortLabel: "Healthcare", headerContextLabel: "for Healthcare", slug: "healthcare"},
    {label: "Accounting & Audit Firms", shortLabel: "Accounting", headerContextLabel: "for Accounting", slug: "accounting"},
    {label: "Banks & Lending Institutions", shortLabel: "Banking", headerContextLabel: "for Banking", slug: "banking"},
];

const listeners = new Set<() => void>();
let sessionIndustry: IndustrySlug | null = null;

export function isIndustrySlug(value: string | null | undefined): value is IndustrySlug
{
    return INDUSTRY_OPTIONS.some((option) => option.slug === value);
}

export function isIndustryPageSlug(value: string | null | undefined): value is IndustryPageSlug
{
    return isIndustrySlug(value) && value !== DEFAULT_INDUSTRY_SLUG;
}

export const INDUSTRY_PAGE_LINKS: readonly IndustryPageLink[] = INDUSTRY_OPTIONS.flatMap(({slug, shortLabel}) =>
    isIndustryPageSlug(slug) ? [{label: shortLabel, slug, to: `/industries/${slug}`}] : []);

export function normalizeIndustrySlug(value: string | null): IndustrySlug
{
    return isIndustrySlug(value) ? value : DEFAULT_INDUSTRY_SLUG;
}

export function getStoredIndustry(): IndustrySlug
{
    try
    {
        return normalizeIndustrySlug(localStorage.getItem(INDUSTRY_STORAGE_KEY) ?? sessionIndustry);
    }
    catch
    {
        return sessionIndustry ?? DEFAULT_INDUSTRY_SLUG;
    }
}

export function setStoredIndustry(slug: IndustrySlug): void
{
    try
    {
        localStorage.setItem(INDUSTRY_STORAGE_KEY, slug);
        sessionIndustry = null;
    }
    catch
    {
        sessionIndustry = slug;
    }
    listeners.forEach((listener) => listener());
}

export function migrateStoredIndustry(): void
{
    try
    {
        const value = localStorage.getItem(INDUSTRY_STORAGE_KEY);
        if (value !== null && !isIndustrySlug(value)) setStoredIndustry(DEFAULT_INDUSTRY_SLUG);
    }
    catch
    {
        return;
    }
}

export function subscribeToStoredIndustry(listener: () => void): () => void
{
    listeners.add(listener);
    window.addEventListener("storage", listener);

    return () =>
    {
        listeners.delete(listener);
        window.removeEventListener("storage", listener);
    };
}
