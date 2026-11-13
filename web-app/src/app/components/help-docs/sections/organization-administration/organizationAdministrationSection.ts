import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {organizationAdministrationOverviewArticle} from "./organizationAdministrationOverviewArticle";
import {registeringAnOrganizationArticle} from "./registeringAnOrganizationArticle";
import {peopleAndGroupsArticle} from "./peopleAndGroupsArticle";
import {rolesAndPermissionsArticle} from "./rolesAndPermissionsArticle";
import {singleSignOnArticle} from "./singleSignOnArticle";
import {sessionPolicyArticle} from "./sessionPolicyArticle";
import {trustedOrganizationsArticle} from "./trustedOrganizationsArticle";
import {auditWorkspaceArticle} from "./auditWorkspaceArticle";

export const organizationAdministrationSection: HelpSectionDefinition = {
    id: "organization-administration",
    title: "Organization administration",
    articles: [
        organizationAdministrationOverviewArticle,
        registeringAnOrganizationArticle,
        peopleAndGroupsArticle,
        rolesAndPermissionsArticle,
        singleSignOnArticle,
        sessionPolicyArticle,
        trustedOrganizationsArticle,
        auditWorkspaceArticle,
    ],
};
