import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {platformAdministrationOverviewArticle} from "./platformAdministrationOverviewArticle";
import {platformOrganizationsArticle} from "./platformOrganizationsArticle";
import {platformTrialsArticle} from "./platformTrialsArticle";
import {platformContentArticle} from "./platformContentArticle";
import {platformAuditArticle} from "./platformAuditArticle";

export const platformAdministrationSection: HelpSectionDefinition = {
    id: "platform-administration",
    title: "Platform administration",
    articles: [
        platformAdministrationOverviewArticle,
        platformOrganizationsArticle,
        platformTrialsArticle,
        platformContentArticle,
        platformAuditArticle,
    ],
};
