import {describe, expect, it} from 'vitest';
import {helpInlineLinkTargets, parseHelpInline, stripHelpInline} from './helpInlineMarkup';

describe('help inline markup', () =>
{
    it('splits bold labels, code, and article links from plain text', () =>
    {
        expect(parseHelpInline('Select **Save**, enter `{{KEY}}`, then see [Blueprints](blueprint-overview).')).toEqual([
            {kind: 'text', text: 'Select '},
            {kind: 'bold', text: 'Save'},
            {kind: 'text', text: ', enter '},
            {kind: 'code', text: '{{KEY}}'},
            {kind: 'text', text: ', then see '},
            {kind: 'link', text: 'Blueprints', articleId: 'blueprint-overview'},
            {kind: 'text', text: '.'},
        ]);
    });

    it('reduces markup to plain text and lists the articles it links to', () =>
    {
        expect(stripHelpInline('Open **Settings** and read [this](key-concepts).')).toBe('Open Settings and read this.');
        expect(helpInlineLinkTargets('[a](one) and [b](two-three)')).toEqual(['one', 'two-three']);
    });
});
