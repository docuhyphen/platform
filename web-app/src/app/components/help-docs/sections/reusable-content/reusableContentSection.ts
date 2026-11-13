import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {reusableContentOverviewArticle} from "./reusableContentOverviewArticle";
import {documentLibraryArticle} from "./documentLibraryArticle";
import {blueprintOverviewArticle} from "./blueprintOverviewArticle";
import {usingBlueprintsArticle} from "./usingBlueprintsArticle";
import {managingBlueprintsArticle} from "./managingBlueprintsArticle";
import {organizationBlueprintsArticle} from "./organizationBlueprintsArticle";
import {platformBlueprintsArticle} from "./platformBlueprintsArticle";
import {variablesOverviewArticle} from "./variablesOverviewArticle";
import {usingVariableTokensArticle} from "./usingVariableTokensArticle";
import {personalVariablesArticle} from "./personalVariablesArticle";
import {organizationVariablesArticle} from "./organizationVariablesArticle";
import {sequencesArticle} from "./sequencesArticle";
import {fieldsOverviewArticle} from "./fieldsOverviewArticle";

export const reusableContentSection: HelpSectionDefinition = {
    id: "reusable-content",
    title: "Reusable content",
    articles: [
        reusableContentOverviewArticle,
        documentLibraryArticle,
        blueprintOverviewArticle,
        usingBlueprintsArticle,
        managingBlueprintsArticle,
        organizationBlueprintsArticle,
        platformBlueprintsArticle,
        variablesOverviewArticle,
        usingVariableTokensArticle,
        personalVariablesArticle,
        organizationVariablesArticle,
        sequencesArticle,
        fieldsOverviewArticle,
    ],
};
