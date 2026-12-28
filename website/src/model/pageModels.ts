import type {ComponentType} from "react";

export type PageId =
    | "landing"
    | "pricing"
    | "industries"
    | "security"
    | "privacyPolicy"
    | "termsOfService"
    | "notFound";

export type PageComponents = Readonly<Record<PageId, ComponentType>>;

export interface AppProps
{
    pages: PageComponents;
}
