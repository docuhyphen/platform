import {describe, expect, it} from "vitest";
import {INDEXABLE_ROUTES, PRERENDERED_ROUTES, renderApp, renderSeoHead, renderStyleHead} from "./entry-server.tsx";
import {INDUSTRY_PAGE_LINKS, INDUSTRY_PAGES_ENABLED} from "./landing/industryOptions.ts";
import {storyProfileCatalog} from "./landing/story-catalog/storyProfileCatalog.ts";

const toText = (markup: string) => markup
    .replace(/<style.*?<\/style>/gs, "")
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"')
    .replace(/\s+/g, " ");

describe("prerendering", () =>
{
    it("runs without browser globals", () =>
    {
        expect(typeof window).toBe("undefined");
        expect(typeof document).toBe("undefined");
    });

    it.each(PRERENDERED_ROUTES)("renders %s with one main heading and unique ids", (route) =>
    {
        const markup = renderApp(route);
        const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
        const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);

        expect(markup.match(/<h1[\s>]/g)).toHaveLength(1);
        expect(markup).toContain("<main");
        expect(markup).toContain('id="site-footer"');
        expect(duplicates).toEqual([]);
        expect(renderStyleHead()).toContain("<style");
        expect(renderSeoHead(route)).toContain("<title>");
    });

    it("includes the full home story", () =>
    {
        const text = toText(renderApp("/"));
        const {hero, reality, walkthrough, engine, contact} = storyProfileCatalog.general;

        [
            hero.supportingText,
            ...reality.thesis,
            walkthrough.title,
            engine.automationSummary,
            ...engine.capabilities.map(({surfaceSummary}) => surfaceSummary),
            contact.headline,
            "Coming soon",
            "If you can ask, you can use DocuHyphen.",
        ].forEach((copy) => expect(text).toContain(copy));
    });

    it.runIf(INDUSTRY_PAGES_ENABLED).each(INDUSTRY_PAGE_LINKS)("renders the $slug profile on its page", ({slug, to}) =>
    {
        const text = toText(renderApp(to));
        expect(text).toContain(storyProfileCatalog[slug].headerContextLabel);
        expect(text).toContain(storyProfileCatalog[slug].workspaceDemo.exchanges[0].title);
    });

    it.skipIf(INDUSTRY_PAGES_ENABLED).each(INDUSTRY_PAGE_LINKS)("keeps the $slug page offline", ({to}) =>
    {
        expect(PRERENDERED_ROUTES).not.toContain(to);
        expect(INDEXABLE_ROUTES).not.toContain(to);
        expect(toText(renderApp(to))).toBe(toText(renderApp("/404")));
        expect(renderSeoHead(to)).toContain("noindex");
    });
});
