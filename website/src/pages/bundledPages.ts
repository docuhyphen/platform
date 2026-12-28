import type {PageComponents} from "../model/pageModels.ts";
import {IndustriesPage} from "./industries-page/IndustriesPage.tsx";
import {LandingPage} from "./landing-page/LandingPage.tsx";
import {PrivacyPolicyPage} from "./legal-document-page/PrivacyPolicyPage.tsx";
import {TermsOfServicePage} from "./legal-document-page/TermsOfServicePage.tsx";
import {NotFoundPage} from "./not-found-page/NotFoundPage.tsx";
import {PricingPage} from "./pricing-page/PricingPage.tsx";
import {SecurityPage} from "./security-page/SecurityPage.tsx";

export const bundledPages: PageComponents = {
    landing: LandingPage,
    pricing: PricingPage,
    industries: IndustriesPage,
    security: SecurityPage,
    privacyPolicy: PrivacyPolicyPage,
    termsOfService: TermsOfServicePage,
    notFound: NotFoundPage,
};
