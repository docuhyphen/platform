export type SeoRobots = "index,follow" | "noindex,follow" | "noindex,nofollow";

export type BreadcrumbItem = {
    name: string;
    path: string;
};

export type RouteSeo = {
    path: string;
    title: string;
    description: string;
    canonicalPath: string;
    robots: SeoRobots;
    openGraphTitle: string;
    openGraphDescription: string;
    openGraphPath: string;
    openGraphImagePath: string;
    twitterCard: "summary_large_image";
    twitterTitle: string;
    twitterDescription: string;
    twitterImagePath: string;
    pageType: "home" | "webpage" | "industry" | "pricing" | "not-found";
    breadcrumbs?: readonly BreadcrumbItem[];
};

export type RouteSeoInput = Omit<RouteSeo,
    "openGraphTitle" | "openGraphDescription" | "openGraphPath" | "openGraphImagePath" |
    "twitterCard" | "twitterTitle" | "twitterDescription" | "twitterImagePath"
>;
