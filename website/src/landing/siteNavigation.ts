import type {NavigationGroup, NavigationLink} from "../model/navigationModels.ts";
import {INDUSTRY_PAGE_LINKS, INDUSTRY_PAGES_ENABLED} from "./industryOptions.ts";

const howItWorks: NavigationLink = {id: "how-it-works", label: "How it works", to: "/#live-workspace"};
const capabilities: NavigationLink = {id: "capabilities", label: "Capabilities", to: "/#platform-engine"};
const pricing: NavigationLink = {id: "pricing", label: "Pricing", to: "/pricing"};
const security: NavigationLink = {id: "security", label: "Security", to: "/security"};
const contact: NavigationLink = {id: "contact", label: "Contact", to: "/#home-contact-info"};

export const DESKTOP_NAVIGATION: readonly NavigationLink[] = [howItWorks, capabilities, pricing];
export const UTILITY_NAVIGATION: readonly NavigationLink[] = [security, contact];
export const MOBILE_NAVIGATION: readonly NavigationLink[] = [howItWorks, capabilities, pricing, security, contact];

const industries: NavigationGroup = {
    id: "industries",
    title: "Industries",
    links: INDUSTRY_PAGE_LINKS.map(({slug, label, to}) => ({id: slug, label, to})),
};

export const FOOTER_NAVIGATION: readonly NavigationGroup[] = [
    {
        id: "platform",
        title: "Platform",
        links: [howItWorks, capabilities, pricing, security],
    },
    ...(INDUSTRY_PAGES_ENABLED ? [industries] : []),
    {
        id: "legal",
        title: "Legal",
        links: [
            {id: "privacy-policy", label: "Privacy Policy", to: "/privacy-policy"},
            {id: "terms-of-service", label: "Terms of Service", to: "/terms-of-service"},
        ],
    },
];
