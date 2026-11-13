import {tabIds} from "./settingsTabs.ts";

export const SETTINGS_TAB_HELP_TOPICS: Record<string, string> = {
    [tabIds.profile]: "profile-settings",
    [tabIds.myGroups]: "personal-groups",
    [tabIds.linkedAccounts]: "linked-accounts",
    [tabIds.sessions]: "device-sessions",
    [tabIds.appSettings]: "notification-preferences",
    [tabIds.organizationBilling]: "billing",
    [tabIds.documents]: "document-library-overview",
    [tabIds.blueprints]: "blueprint-overview",
    [tabIds.fields]: "fields-overview",
    [tabIds.informationRequestTemplates]: "request-templates",
    [tabIds.workflows]: "workflow-overview",
    [tabIds.sequences]: "managing-sequences",
    [tabIds.variables]: "variables-overview",
    [tabIds.communications]: "communications-overview",
    [tabIds.organization]: "organization-administration-overview",
    [tabIds.audit]: "audit-workspace-overview",
};

export const helpTopicForSettingsTab = (tabId: string, registersOrganization: boolean): string | undefined =>
    tabId === tabIds.organization && registersOrganization
        ? "registering-an-organization"
        : SETTINGS_TAB_HELP_TOPICS[tabId];
