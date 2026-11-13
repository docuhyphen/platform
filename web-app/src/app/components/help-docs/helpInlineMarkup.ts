import type {HelpArticleDefinition, HelpBlock, HelpInlineToken} from "./model/helpDocModels";

const INLINE_PATTERN = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([a-z0-9-]+)\)/g;

export const parseHelpInline = (text: string): HelpInlineToken[] =>
{
    const tokens: HelpInlineToken[] = [];
    let cursor = 0;
    for (const match of text.matchAll(INLINE_PATTERN))
    {
        const index = match.index ?? 0;
        if (index > cursor) tokens.push({kind: "text", text: text.slice(cursor, index)});
        if (match[1] !== undefined) tokens.push({kind: "bold", text: match[1]});
        else if (match[2] !== undefined) tokens.push({kind: "code", text: match[2]});
        else tokens.push({kind: "link", text: match[3], articleId: match[4]});
        cursor = index + match[0].length;
    }
    if (cursor < text.length) tokens.push({kind: "text", text: text.slice(cursor)});
    return tokens;
};

export const stripHelpInline = (text: string): string =>
    parseHelpInline(text).map(token => token.text).join("");

export const helpInlineLinkTargets = (text: string): string[] =>
    parseHelpInline(text).flatMap(token => token.kind === "link" ? [token.articleId] : []);

export const helpBlockTexts = (block: HelpBlock): string[] =>
{
    switch (block.kind)
    {
        case "steps":
        case "list":
            return block.items;
        case "table":
            return [...block.columns, ...block.rows.flat()];
        default:
            return [block.text];
    }
};

export const helpArticleBodyTexts = (article: HelpArticleDefinition): string[] =>
    article.blocks.flatMap(helpBlockTexts);

export const helpArticleLinkTargets = (article: HelpArticleDefinition): string[] =>
    helpArticleBodyTexts(article).flatMap(helpInlineLinkTargets);
