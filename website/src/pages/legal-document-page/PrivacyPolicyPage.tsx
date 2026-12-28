import {LegalDocumentPage} from "./LegalDocumentPage.tsx";
import {privacyPolicyDocument} from "./legalDocuments.ts";

export function PrivacyPolicyPage()
{
    return <LegalDocumentPage document={privacyPolicyDocument}/>;
}
