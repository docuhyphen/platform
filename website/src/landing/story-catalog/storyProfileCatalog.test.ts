import {describe, expect, it} from "vitest";
import {INDUSTRY_OPTIONS} from "../industryOptions.ts";
import {storyProfileCatalog} from "./storyProfileCatalog.ts";

const PREVIEW_PATHS = Object.keys(import.meta.glob("/public/demo-previews/*.svg"));

const collectText = (value: unknown): string[] =>
{
    if (typeof value === "string") return [value.replace(/\{[a-z-]+\}/g, "")];
    return typeof value === "object" && value !== null ? Object.values(value).flatMap(collectText) : [];
};

it("gives every profile its own hero", () =>
{
    const heroes = Object.values(storyProfileCatalog).map(({hero}) => hero);
    expect(new Set(heroes.map(({headline}) => headline)).size).toBe(INDUSTRY_OPTIONS.length);
    expect(new Set(heroes.map(({supportingText}) => supportingText)).size).toBe(INDUSTRY_OPTIONS.length);
});

describe.each(INDUSTRY_OPTIONS.map(({slug}) => slug))("%s story profile", (slug) =>
{
    const profile = storyProfileCatalog[slug];

    it("covers every story section", () =>
    {
        expect(profile.reality.items).toHaveLength(4);
        expect(profile.walkthrough.steps).toHaveLength(5);
        expect(profile.engine.capabilities).toHaveLength(6);
    });

    it("provides a complete workspace", () =>
    {
        const {workspaceDemo} = profile;
        expect(workspaceDemo.exchanges).toHaveLength(2);
        expect(workspaceDemo.documents).toHaveLength(2);
        expect(workspaceDemo.workflowSteps.map(({kind}) => kind)).toEqual(["intake", "condition", "decision", "webhook"]);
        expect(workspaceDemo.auditEntries).toHaveLength(4);
        expect(PREVIEW_PATHS).toContain(`/public${workspaceDemo.previewSrc}`);
    });

    it("uses plain punctuation and full product names", () =>
    {
        const copy = collectText(profile).join("\n");
        expect(copy).not.toMatch(/[\u2010-\u2015\u2190-\u21ff\u2600-\u27bf]|\p{Extended_Pictographic}|->/u);
        expect(copy).not.toMatch(/\borgs?\b/i);
        expect(copy).not.toMatch(/\bexchanges?\b(?! documents)/);
    });
});
