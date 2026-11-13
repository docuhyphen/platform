import {createContext} from "react";
import type {HelpArticleLinkContextValue} from "../model/helpDocModels";

export const HelpArticleLinkContext = createContext<HelpArticleLinkContextValue>({
    isPublic: false,
    isArticleVisible: () => false,
    onNavigate: () => undefined,
});
