import type {HelpArticle, HelpSearchResult} from "./model/helpDocModels";
import {helpArticleBodyTexts, stripHelpInline} from "./helpInlineMarkup";

const SNIPPET_RADIUS = 70;

type SearchableArticle = {
    article: HelpArticle;
    title: string;
    keywords: string;
    summary: string;
    section: string;
    body: string[];
};

type ScoredResult = HelpSearchResult & { score: number; order: number };

const searchableCache = new Map<string, SearchableArticle>();

const toSearchable = (article: HelpArticle): SearchableArticle =>
{
    const cached = searchableCache.get(article.id);
    if (cached) return cached;
    const searchable: SearchableArticle = {
        article,
        title: article.title.toLowerCase(),
        keywords: article.keywords.join(" ").toLowerCase(),
        summary: article.summary.toLowerCase(),
        section: article.sectionTitle.toLowerCase(),
        body: helpArticleBodyTexts(article).map(stripHelpInline),
    };
    searchableCache.set(article.id, searchable);
    return searchable;
};

const snippetAround = (text: string, index: number, length: number): string =>
{
    const start = Math.max(0, index - SNIPPET_RADIUS);
    const end = Math.min(text.length, index + length + SNIPPET_RADIUS);
    return `${start > 0 ? "..." : ""}${text.slice(start, end).trim()}${end < text.length ? "..." : ""}`;
};

const bodySnippet = (searchable: SearchableArticle, term: string): string | undefined =>
{
    for (const text of searchable.body)
    {
        const index = text.toLowerCase().indexOf(term);
        if (index >= 0) return snippetAround(text, index, term.length);
    }
    return undefined;
};

const termScore = (searchable: SearchableArticle, term: string): number =>
{
    let score = 0;
    if (searchable.title.includes(term)) score += 8;
    if (searchable.keywords.includes(term)) score += 5;
    if (searchable.summary.includes(term)) score += 3;
    if (searchable.section.includes(term)) score += 2;
    if (searchable.body.some((text) => text.toLowerCase().includes(term))) score += 1;
    return score;
};

const scoreArticle = (article: HelpArticle, terms: string[], order: number): ScoredResult | null =>
{
    const searchable = toSearchable(article);
    const scores = terms.map((term) => termScore(searchable, term));
    if (scores.some((score) => score === 0)) return null;
    const titleOnly = terms.every((term) => searchable.title.includes(term));
    const snippet = titleOnly ? article.summary : bodySnippet(searchable, terms[0]) ?? article.summary;
    return {article, snippet, score: scores.reduce((total, score) => total + score, 0), order};
};

export const searchHelpArticles = (query: string, articles: HelpArticle[]): HelpSearchResult[] =>
{
    const terms = query.trim().toLowerCase().split(/\s+/).filter((term) => term.length > 0);
    if (terms.length === 0) return [];
    return articles
        .map((article, order) => scoreArticle(article, terms, order))
        .filter((result): result is ScoredResult => result !== null)
        .sort((first, second) => second.score - first.score || first.order - second.order)
        .map(({article, snippet}) => ({article, snippet}));
};
