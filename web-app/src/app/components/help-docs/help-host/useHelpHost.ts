import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import type {HelpArticleRequest, HelpSidebarContextValue} from "../model/helpDocModels";
import {HELP_ARTICLE_QUERY_PARAMETER} from "../helpDocLinks.ts";

type HelpTopicEntry = { token: number; articleId: string };

export const useHelpHost = (enabled: boolean, routeTopic?: string) =>
{
    const [isOpen, setIsOpen] = useState(false);
    const [request, setRequest] = useState<HelpArticleRequest | undefined>();
    const counterRef = useRef(0);
    const isOpenRef = useRef(false);
    const topicsRef = useRef<HelpTopicEntry[]>([]);
    const routeTopicRef = useRef(routeTopic);

    useEffect(() =>
    {
        isOpenRef.current = isOpen;
    }, [isOpen]);

    useEffect(() =>
    {
        routeTopicRef.current = routeTopic;
    }, [routeTopic]);

    const openHelpArticle = useCallback((articleId: string) =>
    {
        counterRef.current += 1;
        setRequest({articleId, nonce: counterRef.current});
        setIsOpen(true);
    }, []);

    const registerHelpTopic = useCallback((articleId: string) =>
    {
        counterRef.current += 1;
        const token = counterRef.current;
        topicsRef.current = [...topicsRef.current, {token, articleId}];
        return () =>
        {
            topicsRef.current = topicsRef.current.filter((entry) => entry.token !== token);
        };
    }, []);

    const toggleHelp = useCallback(() =>
    {
        if (isOpenRef.current)
        {
            setIsOpen(false);
            return;
        }
        const topics = topicsRef.current;
        const topic = topics.length > 0 ? topics[topics.length - 1].articleId : routeTopicRef.current;
        if (topic) openHelpArticle(topic);
        else setIsOpen(true);
    }, [openHelpArticle]);

    useEffect(() =>
    {
        if (!enabled) return;
        const url = new URL(window.location.href);
        const requestedArticleId = url.searchParams.get(HELP_ARTICLE_QUERY_PARAMETER);
        if (!requestedArticleId) return;
        openHelpArticle(requestedArticleId);
        url.searchParams.delete(HELP_ARTICLE_QUERY_PARAMETER);
        window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    }, [enabled, openHelpArticle]);

    useEffect(() =>
    {
        if (!enabled) return;
        const onKeyDown = (event: KeyboardEvent) =>
        {
            if (event.key !== "F1" || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            toggleHelp();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [enabled, toggleHelp]);

    const contextValue = useMemo<HelpSidebarContextValue>(
        () => ({openHelpArticle, registerHelpTopic}),
        [openHelpArticle, registerHelpTopic],
    );

    return {isOpen, setIsOpen, request, toggleHelp, contextValue};
};
