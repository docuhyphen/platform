const PANEL_WIDTH_KEY = "docuhyphen.help.panelWidth";
const LAST_ARTICLE_KEY = "docuhyphen.help.lastArticle";

const readValue = (key: string): string | null =>
{
    try
    {
        return window.localStorage.getItem(key);
    }
    catch
    {
        return null;
    }
};

const writeValue = (key: string, value: string): void =>
{
    try
    {
        window.localStorage.setItem(key, value);
    }
    catch
    {
        return;
    }
};

export const readStoredHelpPanelWidth = (): number | undefined =>
{
    const width = Number(readValue(PANEL_WIDTH_KEY));
    return Number.isFinite(width) && width > 0 ? width : undefined;
};

export const storeHelpPanelWidth = (width: number): void => writeValue(PANEL_WIDTH_KEY, String(Math.round(width)));

export const readStoredHelpArticleId = (): string | undefined => readValue(LAST_ARTICLE_KEY) ?? undefined;

export const storeHelpArticleId = (articleId: string): void => writeValue(LAST_ARTICLE_KEY, articleId);
