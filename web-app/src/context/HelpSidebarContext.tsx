import {createContext, useContext, useEffect} from "react";
import type {HelpSidebarContextValue} from "../app/components/help-docs/model/helpDocModels.ts";

export const HelpSidebarContext = createContext<HelpSidebarContextValue>({
    openHelpArticle: () => undefined,
    registerHelpTopic: () => () => undefined,
});

export const useHelpSidebar = () => useContext(HelpSidebarContext);

export const useHelpTopic = (articleId: string | undefined) =>
{
    const {registerHelpTopic} = useHelpSidebar();
    useEffect(() => articleId ? registerHelpTopic(articleId) : undefined, [articleId, registerHelpTopic]);
};
