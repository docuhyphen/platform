/** @vitest-environment jsdom */
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {afterEach, describe, expect, it} from 'vitest';
import {cleanup, render} from '@testing-library/react';
import type {HelpArticle} from './model/helpDocModels';
import {HELP_DOC_ARTICLES, HELP_DOC_SECTIONS, getHelpDocArticleById} from './helpDocsRegistry';
import {helpArticleBodyTexts, helpArticleLinkTargets, stripHelpInline} from './helpInlineMarkup';
import HelpArticleBlock from './help-article-view/help-article-block/HelpArticleBlock';
import {SETTINGS_TAB_HELP_TOPICS} from '../../settings/settingsTabHelpTopics';
import {EXCHANGE_TAB_HELP_TOPICS} from '../../exchanges/components/exchange-tabs-header/exchangeTabHelpTopics';

const SOURCE_DIR = join(process.cwd(), 'src');
const HELP_DOCS_DIR = join(SOURCE_DIR, 'app', 'components', 'help-docs');
const SECTIONS_DIR = join(HELP_DOCS_DIR, 'sections');

const lineCount = (path: string): number => readFileSync(path, 'utf8').replace(/\n$/, '').split('\n').length;

const sourceFiles = (directory: string): string[] => readdirSync(directory).flatMap((name) =>
{
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return name === 'node_modules' ? [] : sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\.(ts|tsx)$/.test(name) ? [path] : [];
});

const everyText = (article: HelpArticle): string[] =>
    [article.title, article.summary, ...article.keywords, ...helpArticleBodyTexts(article)];

const outgoingLinks = (article: HelpArticle): string[] => [...helpArticleLinkTargets(article), ...(article.related ?? [])];

const isRespondentArticle = (article: HelpArticle) => article.audiences.includes('respondent');

const isPlatformOnly = (article: HelpArticle) => article.audiences.every((audience) => audience === 'app-admin');

afterEach(cleanup);

describe('help documentation structure', () =>
{
    it('lists the sections in reading order, from everyday work to administration', () =>
    {
        expect(HELP_DOC_SECTIONS.map((section) => section.id)).toEqual([
            'getting-started', 'exchanges', 'reusable-content', 'information-requests',
            'automation', 'your-account', 'organization-administration', 'platform-administration',
        ]);
        expect(HELP_DOC_ARTICLES[0].id).toBe('help-starter-guide');
    });

    it('gives every article a unique id, a title, a one-sentence summary, keywords, and an audience', () =>
    {
        const ids = HELP_DOC_ARTICLES.map((article) => article.id);

        expect(new Set(ids).size).toBe(ids.length);
        HELP_DOC_ARTICLES.forEach((article) =>
        {
            expect(article.id, article.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
            expect(article.title.length, article.id).toBeGreaterThan(0);
            expect(article.summary, article.id).toMatch(/^[^.!?]+[.!?]$/);
            expect(article.keywords.length, article.id).toBeGreaterThan(0);
            expect(article.audiences.length, article.id).toBeGreaterThan(0);
            expect(article.blocks.length, article.id).toBeGreaterThan(0);
        });
    });

    it('links only to articles that exist', () =>
    {
        const broken = HELP_DOC_ARTICLES.flatMap((article) =>
            outgoingLinks(article).filter((target) => !getHelpDocArticleById(target)).map((target) => `${article.id} -> ${target}`));

        expect(broken).toEqual([]);
    });

    it('links to every article from at least one other article', () =>
    {
        const linked = new Set(HELP_DOC_ARTICLES.flatMap((article) =>
            outgoingLinks(article).filter((target) => target !== article.id)));
        const unlinked = HELP_DOC_ARTICLES
            .filter((article) => article.id !== 'help-starter-guide' && !linked.has(article.id))
            .map((article) => article.id);

        expect(unlinked).toEqual([]);
    });

    it('opens each section with an overview that links to every other article in the section', () =>
    {
        HELP_DOC_SECTIONS.forEach((section) =>
        {
            const [overview, ...others] = section.articles;
            const targets = new Set(helpArticleLinkTargets(overview));
            const missing = others.map((article) => article.id).filter((articleId) => !targets.has(articleId));

            expect(missing, overview.id).toEqual([]);
        });
    });

    it('keeps respondent articles linked only to articles people without an account can open', () =>
    {
        const leaks = HELP_DOC_ARTICLES.filter(isRespondentArticle).flatMap((article) =>
            outgoingLinks(article)
                .filter((target) => !isRespondentArticle(getHelpDocArticleById(target) as HelpArticle))
                .map((target) => `${article.id} -> ${target}`));

        expect(leaks).toEqual([]);
    });

    it('keeps App Admin articles out of links that everyone else follows', () =>
    {
        const leaks = HELP_DOC_ARTICLES.filter((article) => !isPlatformOnly(article)).flatMap((article) =>
            outgoingLinks(article)
                .filter((target) => isPlatformOnly(getHelpDocArticleById(target) as HelpArticle))
                .map((target) => `${article.id} -> ${target}`));

        expect(leaks).toEqual([]);
    });

    it('points every screen, route, and dialog at an article that exists', () =>
    {
        const sourceTopics = sourceFiles(SOURCE_DIR)
            .filter((path) => !path.includes('help-docs'))
            .flatMap((path) => [...readFileSync(path, 'utf8')
                .matchAll(/helpTopic="([a-z0-9-]+)"|<PublicHelp topic="([a-z0-9-]+)"|openHelpArticle\(["']([a-z0-9-]+)["']\)/g)]
                .map((match) => match[1] ?? match[2] ?? match[3]));
        const topics = [
            ...sourceTopics,
            ...Object.values(SETTINGS_TAB_HELP_TOPICS),
            ...Object.values(EXCHANGE_TAB_HELP_TOPICS),
            'registering-an-organization',
        ];

        expect(sourceTopics.length).toBeGreaterThan(12);
        expect(topics.filter((articleId) => !getHelpDocArticleById(articleId))).toEqual([]);
    });
});

describe('help documentation house style', () =>
{
    const BANNED = [
        /\b(GET|POST|PUT|PATCH|DELETE) \//, /If-(None-)?Match/, /\bUUID\b/, /isTemplate/, /soft[- ]delet/i,
        /through the API/i, /only through the API/i, /zero-based/i, /\$subject/, /\batomically\b/i, /JSON body/i,
        /\bprojections?\b/i, /\bendpoints?\b/i, /\bscheduler\b/i, /No screen offers/i, /fails? closed/i,
        /allowlist/i, /\bthe engine\b/i, /execution grant/i, /\bdeployment\b/i,
    ];
    const STYLE = [
        /\bclick(s|ed|ing)?\b/i, /organis/i, /customis/i, /personalis/i, /colour/i, /behaviour/i, /unauthoris/i,
        /\bcanceled\b/i,
    ];
    const CHARACTERS = [/[\u{2014}\u{2013}\u{2192}\u{2018}\u{2019}\u{201C}\u{201D}]/u, /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u];
    const withoutAppLabels = (text: string): string => text.replace(/\*\*[^*]+\*\*/g, '');

    it('never describes implementation details', () =>
    {
        const findings = HELP_DOC_ARTICLES.flatMap((article) => everyText(article).flatMap((text) =>
            BANNED.filter((pattern) => pattern.test(text)).map((pattern) => `${article.id}: ${pattern} in "${text.slice(0, 80)}"`)));

        expect(findings).toEqual([]);
    });

    it('says select instead of click, uses US spelling, and avoids dashes, arrows, curly quotes, and emojis', () =>
    {
        const findings = HELP_DOC_ARTICLES.flatMap((article) => everyText(article).flatMap((text) => [
            ...STYLE.filter((pattern) => pattern.test(withoutAppLabels(text))),
            ...CHARACTERS.filter((pattern) => pattern.test(text)),
        ].map((pattern) => `${article.id}: ${pattern} in "${text.slice(0, 80)}"`)));

        expect(findings).toEqual([]);
    });

    it('writes organization in full outside the app labels it quotes', () =>
    {
        const findings = HELP_DOC_ARTICLES.flatMap((article) => [article.title, article.summary, ...helpArticleBodyTexts(article)]
            .map((text) => stripHelpInline(withoutAppLabels(text)))
            .filter((text) => /\borgs?\b/i.test(text))
            .map((text) => `${article.id}: "${text.slice(0, 80)}"`));

        expect(findings).toEqual([]);
    });

    it('uses sentence case for article titles', () =>
    {
        const allowed = new Set(['Exchange', 'Exchanges', 'Help', 'FAQ', 'Library', 'Information', 'Request', 'Requests',
            'Organizations', 'Administration', 'DocuHyphen']);
        const findings = HELP_DOC_ARTICLES.flatMap((article) => article.title.split(/\s+/).slice(1)
            .filter((word) => /^[A-Z]/.test(word) && !allowed.has(word.replace(/[^A-Za-z]/g, '')))
            .map((word) => `${article.id}: ${word}`));

        expect(findings).toEqual([]);
    });

    it('keeps every section and article file inside its size budget', () =>
    {
        const files = readdirSync(SECTIONS_DIR).flatMap((name) =>
        {
            const path = join(SECTIONS_DIR, name);
            return statSync(path).isDirectory() ? readdirSync(path).map((file) => join(path, file)) : [path];
        });
        const oversizedSections = files.filter((path) => /Section(s)?\.ts$/.test(path) && lineCount(path) >= 300);
        const oversizedArticles = files.filter((path) => /Article\.ts$/.test(path) && lineCount(path) >= 150);

        expect(oversizedSections).toEqual([]);
        expect(oversizedArticles).toEqual([]);
        expect(lineCount(join(HELP_DOCS_DIR, 'helpDocsRegistry.ts'))).toBeLessThan(60);
    });

    it('renders every block with an id on each element it creates', () =>
    {
        HELP_DOC_ARTICLES.forEach((article) =>
        {
            const {container, unmount} = render(<>{article.blocks.map((block, index) => (
                <HelpArticleBlock key={index}
                                  id={`help-${article.id}-block-${index}`}
                                  block={block}/>
            ))}</>);
            const missing = [...container.querySelectorAll('p, h3, ol, ul, li, b, code, a, table, tr, th, td')]
                .filter((element) => !element.id);

            expect(missing.length, article.id).toBe(0);
            unmount();
        });
    });
});
