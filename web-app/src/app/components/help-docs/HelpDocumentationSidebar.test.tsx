/** @vitest-environment jsdom */
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import type {HelpViewer} from './model/helpDocModels';
import HelpDocumentationSidebar from './HelpDocumentationSidebar';
import {PUBLIC_HELP_VIEWER, SIGNED_IN_HELP_VIEWER} from './helpDocVisibility';

const renderPanel = (articleId: string, viewer: HelpViewer = SIGNED_IN_HELP_VIEWER) => render(
    <HelpDocumentationSidebar isOpen
                              onOpenChange={() => undefined}
                              viewer={viewer}
                              request={{articleId, nonce: 1}}/>,
);

const articleHeading = () => screen.getByRole('heading', {level: 2});

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe('help panel', () =>
{
    it('shows the requested article with its audience badge, related articles, and the next article', () =>
    {
        renderPanel('fields-overview');

        expect(articleHeading().textContent).toBe('Fields and schemas');
        expect(screen.getByText('Organization admins')).toBeTruthy();
        expect(screen.getByRole('heading', {name: 'Related articles'})).toBeTruthy();
        expect(screen.getByRole('button', {name: /Next/})).toBeTruthy();
    });

    it('follows a link inside an article and returns with Back', () =>
    {
        renderPanel('help-starter-guide');

        fireEvent.click(screen.getAllByRole('link', {name: 'Key concepts'})[0]);
        expect(articleHeading().textContent).toBe('Key concepts');
        fireEvent.click(screen.getByRole('button', {name: 'Back'}));
        expect(articleHeading().textContent).toBe('Start here');
    });

    it('opens Contents from the breadcrumb and searches article text', () =>
    {
        renderPanel('help-starter-guide');

        fireEvent.click(screen.getByRole('button', {name: 'Getting started'}));
        expect(articleHeading().textContent).toBe('Contents');
        fireEvent.change(screen.getByRole('searchbox', {name: 'Search help'}), {target: {value: 'access code'}});
        expect(screen.getByRole('list', {name: 'Search results'})).toBeTruthy();
    });

    it('gives people without an account the respondent articles without badges or a copy link', () =>
    {
        renderPanel('request-access', PUBLIC_HELP_VIEWER);

        expect(articleHeading().textContent).toBe('Opening a request from an access link');
        expect(screen.queryByRole('button', {name: 'Copy link'})).toBeNull();
        expect(screen.queryByText('Respondents')).toBeNull();
    });
});
