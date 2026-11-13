import type {HelpArticle, HelpSectionDefinition} from "./model/helpDocModels";
import {helpDocSections} from "./sections/helpDocSections";

export const HELP_DOC_SECTIONS: HelpSectionDefinition[] = helpDocSections;

export const HELP_DOC_ARTICLES: HelpArticle[] = helpDocSections.flatMap((section) =>
    section.articles.map((article) => ({
        ...article,
        sectionId: section.id,
        sectionTitle: section.title,
    })),
);

const articlesById = new Map<string, HelpArticle>(HELP_DOC_ARTICLES.map((article) => [article.id, article]));

export const getHelpDocArticleById = (articleId: string): HelpArticle | undefined => articlesById.get(articleId);

export const getDefaultHelpDocArticle = (): HelpArticle => HELP_DOC_ARTICLES[0];
