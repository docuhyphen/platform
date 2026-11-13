import type {HelpSectionDefinition} from "../model/helpDocModels";
import {gettingStartedSection} from "./getting-started/gettingStartedSection";
import {exchangesSection} from "./exchanges/exchangesSection";
import {reusableContentSection} from "./reusable-content/reusableContentSection";
import {informationRequestsSection} from "./information-requests/informationRequestsSection";
import {automationSection} from "./automation/automationSection";
import {yourAccountSection} from "./your-account/yourAccountSection";
import {organizationAdministrationSection} from "./organization-administration/organizationAdministrationSection";
import {platformAdministrationSection} from "./platform-administration/platformAdministrationSection";

export const helpDocSections: HelpSectionDefinition[] = [
    gettingStartedSection,
    exchangesSection,
    reusableContentSection,
    informationRequestsSection,
    automationSection,
    yourAccountSection,
    organizationAdministrationSection,
    platformAdministrationSection,
];
