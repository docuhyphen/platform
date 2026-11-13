/** @vitest-environment jsdom */
import {act, renderHook} from '@testing-library/react';
import {beforeEach, describe, expect, it} from 'vitest';
import type {HelpArticleRequest} from './model/helpDocModels';
import {useHelpDocumentationNavigation} from './useHelpDocumentationNavigation';
import {PUBLIC_HELP_VIEWER, SIGNED_IN_HELP_VIEWER} from './helpDocVisibility';

beforeEach(() => window.localStorage.clear());

describe('help navigation', () =>
{
    it('starts on Start here and goes back and forward through followed links', () =>
    {
        const {result} = renderHook(() => useHelpDocumentationNavigation(SIGNED_IN_HELP_VIEWER));

        expect(result.current.activeArticle?.id).toBe('help-starter-guide');
        act(() => result.current.navigateTo('key-concepts'));
        act(() => result.current.navigateTo('exchange-lifecycle'));
        act(() => result.current.goBack());
        expect(result.current.activeArticle?.id).toBe('key-concepts');
        expect(result.current.canGoForward).toBe(true);
        act(() => result.current.goForward());
        expect(result.current.activeArticle?.id).toBe('exchange-lifecycle');
    });

    it('opens a requested article again after the reader moved on', () =>
    {
        let request: HelpArticleRequest = {articleId: 'manage-access', nonce: 1};
        const {result, rerender} = renderHook(() => useHelpDocumentationNavigation(SIGNED_IN_HELP_VIEWER, request));

        expect(result.current.activeArticle?.id).toBe('manage-access');
        act(() => result.current.navigateTo('key-concepts'));
        request = {articleId: 'manage-access', nonce: 2};
        rerender();
        expect(result.current.activeArticle?.id).toBe('manage-access');
        expect(result.current.showNav).toBe(false);
    });

    it('reopens on the last article read on this device', () =>
    {
        const first = renderHook(() => useHelpDocumentationNavigation(SIGNED_IN_HELP_VIEWER));
        act(() => first.result.current.navigateTo('billing'));
        first.unmount();

        const second = renderHook(() => useHelpDocumentationNavigation(SIGNED_IN_HELP_VIEWER));
        expect(second.result.current.activeArticle?.id).toBe('billing');
    });

    it('shows people without an account only the articles written for respondents', () =>
    {
        const {result} = renderHook(() =>
            useHelpDocumentationNavigation(PUBLIC_HELP_VIEWER, {articleId: 'request-access', nonce: 1}));

        expect(result.current.activeArticle?.id).toBe('request-access');
        expect(result.current.sections.flatMap((section) => section.articles)
            .every((article) => article.audiences.includes('respondent'))).toBe(true);
        act(() => result.current.navigateTo('billing'));
        expect(result.current.activeArticle?.id).toBe('request-access');
    });

    it('lists Platform administration only for people who can open it', () =>
    {
        const everyone = renderHook(() => useHelpDocumentationNavigation(SIGNED_IN_HELP_VIEWER));
        const appAdmin = renderHook(() =>
            useHelpDocumentationNavigation({isPublic: false, canSeePlatformAdministration: true}));

        expect(everyone.result.current.sections.map((section) => section.id)).not.toContain('platform-administration');
        expect(appAdmin.result.current.sections.map((section) => section.id)).toContain('platform-administration');
    });

    it('searches the text of articles', () =>
    {
        const {result} = renderHook(() => useHelpDocumentationNavigation(SIGNED_IN_HELP_VIEWER));

        act(() => result.current.setSearchQuery('access code'));
        expect(result.current.searchResults?.length).toBeGreaterThan(0);
    });
});
