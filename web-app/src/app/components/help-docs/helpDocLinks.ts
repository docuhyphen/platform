export const HELP_ARTICLE_QUERY_PARAMETER = "help";

export const buildHelpArticleUrl = (articleId: string, absolute: boolean): string =>
{
    const url = new URL(window.location.href);
    url.searchParams.set(HELP_ARTICLE_QUERY_PARAMETER, articleId);
    return absolute ? url.toString() : `${url.pathname}${url.search}${url.hash}`;
};
