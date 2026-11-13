export type HelpAudience = "everyone" | "respondent" | "organization-admin" | "app-admin";

export type HelpPlan = "Free" | "Personal" | "Business";

export type HelpBlock =
    | { kind: "paragraph"; text: string }
    | { kind: "heading"; text: string }
    | { kind: "steps"; items: string[] }
    | { kind: "list"; items: string[] }
    | { kind: "table"; columns: string[]; rows: string[][] }
    | { kind: "note"; text: string };

export type HelpArticleDefinition = {
    id: string;
    title: string;
    summary: string;
    keywords: string[];
    audiences: HelpAudience[];
    plans?: HelpPlan[];
    group?: string;
    related?: string[];
    blocks: HelpBlock[];
};

export type HelpSectionDefinition = {
    id: string;
    title: string;
    articles: HelpArticleDefinition[];
};

export type HelpArticle = HelpArticleDefinition & {
    sectionId: string;
    sectionTitle: string;
};

export type HelpInlineToken =
    | { kind: "text"; text: string }
    | { kind: "bold"; text: string }
    | { kind: "code"; text: string }
    | { kind: "link"; text: string; articleId: string };

export type HelpViewer = {
    isPublic: boolean;
    canSeePlatformAdministration: boolean;
};

export type HelpSearchResult = {
    article: HelpArticle;
    snippet: string;
};

export type HelpArticleRequest = {
    articleId: string;
    nonce: number;
};

export type HelpSidebarContextValue = {
    openHelpArticle: (articleId: string) => void;
    registerHelpTopic: (articleId: string) => () => void;
};

export type HelpArticleLinkContextValue = {
    isPublic: boolean;
    isArticleVisible: (articleId: string) => boolean;
    onNavigate: (articleId: string) => void;
};
