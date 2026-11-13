import type {HelpArticle} from "./model/helpDocModels";

const MAX_RELATED = 4;
const MIN_EXPLICIT_RELATED = 2;
const GENERATED_RELATED = 3;

export const relatedHelpArticles = (article: HelpArticle, visibleArticles: HelpArticle[]): HelpArticle[] =>
{
    const byId = new Map(visibleArticles.map((candidate) => [candidate.id, candidate]));
    const explicit = (article.related ?? [])
        .map((articleId) => byId.get(articleId))
        .filter((candidate): candidate is HelpArticle => !!candidate && candidate.id !== article.id);
    if (explicit.length >= MIN_EXPLICIT_RELATED) return explicit.slice(0, MAX_RELATED);
    const position = visibleArticles.indexOf(article);
    const neighbors = visibleArticles
        .map((candidate, index) => ({candidate, distance: Math.abs(index - position)}))
        .filter(({candidate}) => candidate.id !== article.id
            && candidate.sectionId === article.sectionId
            && candidate.group === article.group
            && !explicit.includes(candidate))
        .sort((first, second) => first.distance - second.distance)
        .map(({candidate}) => candidate);
    return [...explicit, ...neighbors].slice(0, GENERATED_RELATED);
};
