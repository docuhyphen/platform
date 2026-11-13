import type {HelpSectionDefinition} from "../../model/helpDocModels";
import {exchangeLifecycleArticle} from "./exchangeLifecycleArticle";
import {startingAnExchangeArticle} from "./startingAnExchangeArticle";
import {findingExchangesArticle} from "./findingExchangesArticle";
import {respondingToAnExchangeArticle} from "./respondingToAnExchangeArticle";
import {exchangeDocumentsArticle} from "./exchangeDocumentsArticle";
import {notesAndCommentsArticle} from "./notesAndCommentsArticle";
import {manageAccessArticle} from "./manageAccessArticle";
import {exchangeFieldsArticle} from "./exchangeFieldsArticle";
import {endingAndRescindingArticle} from "./endingAndRescindingArticle";

export const exchangesSection: HelpSectionDefinition = {
    id: "exchanges",
    title: "Exchanges",
    articles: [
        exchangeLifecycleArticle,
        startingAnExchangeArticle,
        findingExchangesArticle,
        respondingToAnExchangeArticle,
        exchangeDocumentsArticle,
        notesAndCommentsArticle,
        manageAccessArticle,
        exchangeFieldsArticle,
        endingAndRescindingArticle,
    ],
};
