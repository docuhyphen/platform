import type {HelpArticle, HelpArticleDefinition, HelpSectionDefinition, HelpViewer} from "./model/helpDocModels";
import {HELP_DOC_ARTICLES, HELP_DOC_SECTIONS} from "./helpDocsRegistry";

export const SIGNED_IN_HELP_VIEWER: HelpViewer = {isPublic: false, canSeePlatformAdministration: false};

export const PUBLIC_HELP_VIEWER: HelpViewer = {isPublic: true, canSeePlatformAdministration: false};

export const isHelpArticleVisible = (article: HelpArticleDefinition, viewer: HelpViewer): boolean =>
{
    if (viewer.isPublic) return article.audiences.includes("respondent");
    const platformOnly = article.audiences.length > 0 && article.audiences.every((audience) => audience === "app-admin");
    return !platformOnly || viewer.canSeePlatformAdministration;
};

export const visibleHelpSections = (viewer: HelpViewer): HelpSectionDefinition[] =>
    HELP_DOC_SECTIONS
        .map((section) => ({...section, articles: section.articles.filter((article) => isHelpArticleVisible(article, viewer))}))
        .filter((section) => section.articles.length > 0);

export const visibleHelpArticles = (viewer: HelpViewer): HelpArticle[] =>
    HELP_DOC_ARTICLES.filter((article) => isHelpArticleVisible(article, viewer));
