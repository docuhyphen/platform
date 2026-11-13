import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {profileSettingsArticle} from "./profileSettingsArticle";
import {linkedAccountsArticle} from "./linkedAccountsArticle";
import {deviceSessionsArticle} from "./deviceSessionsArticle";
import {notificationPreferencesArticle} from "./notificationPreferencesArticle";
import {personalGroupsArticle} from "./personalGroupsArticle";
import {billingArticle} from "./billingArticle";

export const yourAccountSection: HelpSectionDefinition = {
    id: "your-account",
    title: "Your account",
    articles: [
        profileSettingsArticle,
        linkedAccountsArticle,
        deviceSessionsArticle,
        notificationPreferencesArticle,
        personalGroupsArticle,
        billingArticle,
    ],
};
