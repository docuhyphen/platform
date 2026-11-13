import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import type {HelpArticle, HelpArticleRequest, HelpSearchResult, HelpViewer} from "./model/helpDocModels";
import {isHelpArticleVisible, visibleHelpArticles, visibleHelpSections} from "./helpDocVisibility.ts";
import {getHelpDocArticleById} from "./helpDocsRegistry.ts";
import {searchHelpArticles} from "./helpDocSearch.ts";
import {readStoredHelpArticleId, storeHelpArticleId} from "./helpDocStorage.ts";
import {relatedHelpArticles} from "./helpDocRelations.ts";

type HelpHistory = { entries: string[]; index: number };

const resolveInitialArticleId = (articles: HelpArticle[], request: HelpArticleRequest | undefined): string =>
{
    const visibleIds = new Set(articles.map((article) => article.id));
    const candidates = [request?.articleId, readStoredHelpArticleId()];
    return candidates.find((articleId): articleId is string => !!articleId && visibleIds.has(articleId))
        ?? articles[0]?.id
        ?? "";
};

export const useHelpDocumentationNavigation = (viewer: HelpViewer, request?: HelpArticleRequest) =>
{
    const sections = useMemo(() => visibleHelpSections(viewer), [viewer]);
    const articles = useMemo(() => visibleHelpArticles(viewer), [viewer]);
    const [history, setHistory] = useState<HelpHistory>(() => ({
        entries: [resolveInitialArticleId(articles, request)],
        index: 0,
    }));
    const [showNav, setShowNav] = useState(false);
    const [openSection, setOpenSection] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const handledRequestNonce = useRef<number | undefined>(request?.nonce);

    const activeArticle = articles.find((article) => article.id === history.entries[history.index]) ?? articles[0];
    const activeIndex = activeArticle ? articles.indexOf(activeArticle) : -1;

    const navigateTo = useCallback((articleId: string) =>
    {
        const target = getHelpDocArticleById(articleId);
        if (!target || !isHelpArticleVisible(target, viewer)) return;
        setHistory((current) => current.entries[current.index] === articleId
            ? current
            : {entries: [...current.entries.slice(0, current.index + 1), articleId], index: current.index + 1});
        setOpenSection(target.sectionId);
        setShowNav(false);
    }, [viewer]);

    useEffect(() =>
    {
        if (!request || request.nonce === handledRequestNonce.current) return;
        handledRequestNonce.current = request.nonce;
        navigateTo(request.articleId);
    }, [request, navigateTo]);

    useEffect(() =>
    {
        if (activeArticle) storeHelpArticleId(activeArticle.id);
    }, [activeArticle]);

    const goBack = useCallback(() =>
    {
        setHistory((current) => current.index > 0 ? {...current, index: current.index - 1} : current);
        setShowNav(false);
    }, []);

    const goForward = useCallback(() =>
    {
        setHistory((current) => current.index < current.entries.length - 1 ? {...current, index: current.index + 1} : current);
        setShowNav(false);
    }, []);

    const toggleNav = useCallback(() =>
    {
        setOpenSection(activeArticle?.sectionId ?? "");
        setSearchQuery("");
        setShowNav((open) => !open);
    }, [activeArticle]);

    const showSection = useCallback((sectionId: string) =>
    {
        setOpenSection(sectionId);
        setSearchQuery("");
        setShowNav(true);
    }, []);

    const searchResults = useMemo<HelpSearchResult[] | null>(
        () => searchQuery.trim() ? searchHelpArticles(searchQuery, articles) : null,
        [articles, searchQuery],
    );

    const related = useMemo(
        () => activeArticle ? relatedHelpArticles(activeArticle, articles) : [],
        [activeArticle, articles],
    );

    return {
        sections,
        activeArticle,
        previousArticle: activeIndex > 0 ? articles[activeIndex - 1] : undefined,
        nextArticle: activeIndex >= 0 && activeIndex < articles.length - 1 ? articles[activeIndex + 1] : undefined,
        related,
        isArticleVisible: (articleId: string) => articles.some((article) => article.id === articleId),
        canGoBack: history.index > 0,
        canGoForward: history.index < history.entries.length - 1,
        showNav,
        openSection,
        setOpenSection,
        searchQuery,
        setSearchQuery,
        searchResults,
        navigateTo,
        goBack,
        goForward,
        toggleNav,
        showSection,
    };
};

export type HelpDocumentationNavigation = ReturnType<typeof useHelpDocumentationNavigation>;
