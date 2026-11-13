import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {startHereArticle} from "./startHereArticle";
import {keyConceptsArticle} from "./keyConceptsArticle";
import {workspacesArticle} from "./workspacesArticle";
import {plansAndAllowancesArticle} from "./plansAndAllowancesArticle";
import {usingHelpArticle} from "./usingHelpArticle";
import {faqArticle} from "./faqArticle";

export const gettingStartedSection: HelpSectionDefinition = {
    id: "getting-started",
    title: "Getting started",
    articles: [
        startHereArticle,
        keyConceptsArticle,
        workspacesArticle,
        plansAndAllowancesArticle,
        usingHelpArticle,
        faqArticle,
    ],
};
