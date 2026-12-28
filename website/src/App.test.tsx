import {FluentProvider} from "@fluentui/react-components";
import {act, cleanup, fireEvent, render, screen, waitFor, within} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import App from "./App.tsx";
import {INDUSTRY_OPTIONS, setStoredIndustry} from "./landing/industryOptions.ts";
import {storyProfileCatalog} from "./landing/story-catalog/storyProfileCatalog.ts";
import {bundledPages} from "./pages/bundledPages.ts";
import {stubLayoutObservers, stubMatchMedia} from "./test/browserStubs.ts";
import {lightTheme} from "./theme.ts";

const renderHome = () => render(
    <FluentProvider theme={lightTheme}>
        <MemoryRouter>
            <App pages={bundledPages}/>
        </MemoryRouter>
    </FluentProvider>,
);

const byId = (id: string): HTMLElement =>
{
    const element = document.getElementById(id);
    if (!element) throw new Error(`Missing element ${id}`);
    return element;
};

describe("home page", () =>
{
    beforeEach(() =>
    {
        localStorage.clear();
        stubMatchMedia((query) => query.includes("reduced-motion"));
        stubLayoutObservers();
    });

    afterEach(() =>
    {
        cleanup();
        vi.unstubAllGlobals();
    });

    it("adapts every section when the profile changes", () =>
    {
        renderHome();
        INDUSTRY_OPTIONS.forEach(({slug}) =>
        {
            act(() => setStoredIndustry(slug));
            const {hero, walkthrough, engine, workspaceDemo, contact} = storyProfileCatalog[slug];

            expect(screen.getByRole("heading", {level: 1}).textContent).toBe(hero.headline);
            expect(byId("home-hero-supporting-text").textContent).toBe(hero.supportingText);
            expect(document.body.textContent).toContain(walkthrough.title);
            expect(document.body.textContent).toContain(engine.headline);
            expect(byId("industry-product-demo").textContent).toContain(workspaceDemo.persona.name);
            expect(byId("record-folder-code").textContent).toBe(workspaceDemo.exchanges[0].code);
            expect(byId("home-contact-info-title").textContent).toBe(contact.headline);
        });
    });

    it("takes a chosen process to the workspace running it", async () =>
    {
        const scrollTo = vi.fn();
        vi.stubGlobal("scrollTo", scrollTo);
        renderHome();
        scrollTo.mockClear();

        fireEvent.click(byId("process-card-legal"));

        await waitFor(() => expect(document.activeElement?.id).toBe("live-workspace-heading"));
        expect(scrollTo).toHaveBeenCalledOnce();
        expect(byId("live-workspace-heading").textContent).toBe(storyProfileCatalog.legal.walkthrough.title);
    });

    it("shows each workspace tab on demand", () =>
    {
        renderHome();
        const {workspaceDemo} = storyProfileCatalog.general;
        const openTab = (name: string) =>
        {
            fireEvent.click(within(byId("industry-demo-exchange-tabs")).getByRole("tab", {name}));
            return byId("workspace-panel");
        };

        expect(openTab("Details").textContent).toContain(workspaceDemo.businessFields[0].value);
        expect(openTab("Information Requests").textContent).toContain(workspaceDemo.informationRequests[0].label);
        expect(openTab("Audit").textContent).toContain(workspaceDemo.auditEntries[0].title);
        expect(openTab("Documents").textContent).toContain(workspaceDemo.documents[0].title);

        [["Approve", "Approved"], ["Reject", "Rejected"]].forEach(([action, outcome]) =>
        {
            fireEvent.click(within(openTab("Workflow")).getByRole("button", {name: action}));
            expect(byId("workspace-workflow-decision-status").textContent).toBe(outcome);
        });
    });
});
