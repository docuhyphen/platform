/** @vitest-environment jsdom */
import {act, renderHook} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {useHelpHost} from './useHelpHost';

const openAt = (entry: string) => window.history.replaceState(null, '', entry);

const pressF1 = () => act(() =>
{
    window.dispatchEvent(new KeyboardEvent('keydown', {key: 'F1'}));
});

describe('help host', () =>
{
    it('opens the article named in a copied Help link', () =>
    {
        openAt('/exchanges?tab=documents&help=billing');
        const {result} = renderHook(() => useHelpHost(true));

        expect(result.current.isOpen).toBe(true);
        expect(result.current.request?.articleId).toBe('billing');
        expect(window.location.search).toBe('?tab=documents');
    });

    it('opens the article for the current screen with F1 and closes on the next press', () =>
    {
        const {result} = renderHook(() => useHelpHost(true, 'finding-exchanges'));

        act(() =>
        {
            result.current.contextValue.registerHelpTopic('manage-access');
        });
        pressF1();
        expect(result.current.isOpen).toBe(true);
        expect(result.current.request?.articleId).toBe('manage-access');
        pressF1();
        expect(result.current.isOpen).toBe(false);
    });

    it('falls back to the page topic once the screen topic is gone', () =>
    {
        const {result} = renderHook(() => useHelpHost(true, 'finding-exchanges'));
        const unregister: Array<() => void> = [];

        act(() =>
        {
            unregister.push(result.current.contextValue.registerHelpTopic('manage-access'));
        });
        act(() => unregister.forEach((release) => release()));
        act(() => result.current.toggleHelp());
        expect(result.current.request?.articleId).toBe('finding-exchanges');
    });
});
