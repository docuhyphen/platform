import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {informationRequestsOverviewArticle} from "./informationRequestsOverviewArticle";
import {requestCreatingArticle} from "./requestCreatingArticle";
import {requestIssuingArticle} from "./requestIssuingArticle";
import {requestDueDatesArticle} from "./requestDueDatesArticle";
import {requestAccessArticle} from "./requestAccessArticle";
import {requestSubmissionArticle} from "./requestSubmissionArticle";
import {requestConfirmationsArticle} from "./requestConfirmationsArticle";
import {requestEvidenceArticle} from "./requestEvidenceArticle";
import {requestReviewArticle} from "./requestReviewArticle";
import {requestReviewFindingsArticle} from "./requestReviewFindingsArticle";
import {requestOutcomesArticle} from "./requestOutcomesArticle";
import {requestTemplatesArticle} from "./requestTemplatesArticle";
import {requestTemplatePublishingArticle} from "./requestTemplatePublishingArticle";
import {requestTemplateVersionsArticle} from "./requestTemplateVersionsArticle";
import {requestOperationsArticle} from "./requestOperationsArticle";
import {requestOperationsRecordsArticle} from "./requestOperationsRecordsArticle";
import {recordPreservationArticle} from "./recordPreservationArticle";

export const informationRequestsSection: HelpSectionDefinition = {
    id: "information-requests",
    title: "Information Requests",
    articles: [
        informationRequestsOverviewArticle,
        requestCreatingArticle,
        requestIssuingArticle,
        requestDueDatesArticle,
        requestAccessArticle,
        requestSubmissionArticle,
        requestConfirmationsArticle,
        requestEvidenceArticle,
        requestReviewArticle,
        requestReviewFindingsArticle,
        requestOutcomesArticle,
        requestTemplatesArticle,
        requestTemplatePublishingArticle,
        requestTemplateVersionsArticle,
        requestOperationsArticle,
        requestOperationsRecordsArticle,
        recordPreservationArticle,
    ],
};
