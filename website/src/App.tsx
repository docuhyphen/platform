import {Routes, Route} from "react-router-dom";
import {useState, useSyncExternalStore} from "react";
import {IndustryPickerDialog} from "./landing/industry-picker-dialog/IndustryPickerDialog.tsx";
import {getStoredIndustry} from "./landing/industryOptions.ts";
import type {IndustrySlug} from "./model/industryModels.ts";
import {LandingPage} from "./pages/landing-page/LandingPage.tsx";
import {PricingPage} from "./pages/pricing-page/PricingPage.tsx";
import {IndustriesPage} from "./pages/industries-page/IndustriesPage.tsx";
import {SecurityPage} from "./pages/security-page/SecurityPage.tsx";
import {LegalDocumentPage} from "./pages/legal-document-page/LegalDocumentPage.tsx";
import {
    privacyPolicyDocument,
    termsOfServiceDocument,
} from "./pages/legal-document-page/legalDocuments.ts";
import {NotFoundPage} from "./pages/not-found-page/NotFoundPage.tsx";
import {Seo} from "./seo/Seo.tsx";
import {ScrollToHashHandler} from "./shared/ScrollToHashHandler.tsx";

export default function App()
{
    const storedIndustrySlug = useSyncExternalStore(
        () => () => undefined,
        getStoredIndustry,
        () => null,
    );
    const [selectedIndustrySlug, setSelectedIndustrySlug] = useState<IndustrySlug | null>(null);
    const industrySlug = selectedIndustrySlug ?? storedIndustrySlug;
    const showPicker = industrySlug === null;

    return (
        <>
            <Seo/>
            <ScrollToHashHandler/>
            {showPicker && (
                <IndustryPickerDialog onSelect={(slug) => setSelectedIndustrySlug(slug)}/>
            )}
            <Routes>
                <Route path="/"
                       element={<LandingPage industrySlug={industrySlug}/>}/>
                <Route path="/pricing"
                       element={<PricingPage/>}/>
                <Route path="/industries/:industry"
                       element={<IndustriesPage/>}/>
                <Route path="/security"
                       element={<SecurityPage/>}/>
                <Route
                    path="/privacy-policy"
                    element={<LegalDocumentPage document={privacyPolicyDocument}/>}
                />
                <Route
                    path="/terms-of-service"
                    element={<LegalDocumentPage document={termsOfServiceDocument}/>}
                />
                <Route path="*"
                       element={<NotFoundPage/>}/>
            </Routes>
        </>
    );
}
