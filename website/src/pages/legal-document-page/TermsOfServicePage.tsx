import {LegalDocumentPage} from "./LegalDocumentPage.tsx";
import {termsOfServiceDocument} from "./legalDocuments.ts";

export function TermsOfServicePage()
{
    return <LegalDocumentPage document={termsOfServiceDocument}/>;
}
