import {describe, expect, it} from 'vitest';
import type {HelpArticle} from './model/helpDocModels';
import {searchHelpArticles} from './helpDocSearch';

const article = (id: string, overrides: Partial<HelpArticle>): HelpArticle => ({
    id,
    title: id,
    summary: `About ${id}.`,
    keywords: [],
    audiences: ['everyone'],
    blocks: [],
    sectionId: 'section',
    sectionTitle: 'Section',
    ...overrides,
});

const articles = [
    article('search-test-start', {
        title: 'Starting an Exchange',
        blocks: [{kind: 'paragraph', text: 'Select **Start Exchange** to begin.'}],
    }),
    article('search-test-sso', {
        title: 'Single sign-on setup',
        keywords: ['sso', 'entra'],
        blocks: [{kind: 'paragraph', text: 'Register an app in Microsoft Entra ID.'}],
    }),
    article('search-test-sessions', {
        title: 'Device sessions',
        blocks: [{kind: 'list', items: ['Revoke a session on another device.']}],
    }),
];

describe('help search', () =>
{
    it('finds articles by words in their text and shows a snippet of that text', () =>
    {
        const results = searchHelpArticles('revoke', articles);

        expect(results.map((result) => result.article.id)).toEqual(['search-test-sessions']);
        expect(results[0].snippet).toContain('Revoke a session');
    });

    it('finds articles by keyword and ranks title matches first', () =>
    {
        expect(searchHelpArticles('sso', articles).map((result) => result.article.id)).toEqual(['search-test-sso']);
        expect(searchHelpArticles('exchange', articles)[0].article.id).toBe('search-test-start');
    });

    it('needs every word of the query to match and ignores an empty query', () =>
    {
        expect(searchHelpArticles('entra revoke', articles)).toEqual([]);
        expect(searchHelpArticles('   ', articles)).toEqual([]);
    });
});
