import {act, cleanup, fireEvent, render, screen} from "@testing-library/react";
import {Link, MemoryRouter, useLocation} from "react-router-dom";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {
    INDUSTRY_OPTIONS,
    INDUSTRY_PAGES_ENABLED,
    INDUSTRY_STORAGE_KEY,
    normalizeIndustrySlug,
    setStoredIndustry,
} from "../landing/industryOptions.ts";
import type {StoryProfileSlug} from "../model/storyProfileModels.ts";
import {StoryProfileProvider} from "./StoryProfileContext.tsx";
import {useStoryProfile} from "./useStoryProfile.ts";

const PATHS = ["/", "/industries/accounting"];

function ProfileProbe()
{
    const {activeProfile, activeProfileSlug, selectProfile} = useStoryProfile();
    const {pathname} = useLocation();

    return (
        <>
            <p id="profile-probe">
                {`${pathname} ${activeProfileSlug} ${activeProfile.slug}`}
            </p>
            {INDUSTRY_OPTIONS.map(({slug}) => (
                <button
                    id={`select-${slug}`}
                    key={slug}
                    onClick={() => selectProfile(slug)}
                >
                    {`select ${slug}`}
                </button>
            ))}
            {PATHS.map((path) => (
                <Link
                    id={`go-to-${path}`}
                    key={path}
                    to={path}
                >
                    {`go to ${path}`}
                </Link>
            ))}
        </>
    );
}

const select = (slug: StoryProfileSlug) => fireEvent.click(screen.getByText(`select ${slug}`));
const goTo = (path: string) => fireEvent.click(screen.getByText(`go to ${path}`));

function renderAt(path: string): void
{
    render(
        <MemoryRouter initialEntries={[path]}>
            <StoryProfileProvider>
                <ProfileProbe/>
            </StoryProfileProvider>
        </MemoryRouter>,
    );
}

const expectState = (path: string, slug: StoryProfileSlug) =>
{
    expect(screen.getByText(`${path} ${slug} ${slug}`)).toBeTruthy();
    expect(localStorage.getItem(INDUSTRY_STORAGE_KEY) ?? "general").toBe(slug);
};

describe("StoryProfileProvider", () =>
{
    beforeEach(() => localStorage.clear());

    afterEach(() =>
    {
        cleanup();
        vi.restoreAllMocks();
    });

    it("defaults to the general profile", () =>
    {
        renderAt("/");
        expectState("/", "general");
    });

    it.each(["other", "", "unknown", "toString"])("normalizes stored value %j to general", (stored) =>
    {
        localStorage.setItem(INDUSTRY_STORAGE_KEY, stored);
        renderAt("/");
        expectState("/", "general");
        expect(localStorage.getItem(INDUSTRY_STORAGE_KEY)).toBe("general");
        expect(normalizeIndustrySlug(stored)).toBe("general");
    });

    it("restores a stored profile", () =>
    {
        localStorage.setItem(INDUSTRY_STORAGE_KEY, "banking");
        renderAt("/pricing");
        expectState("/pricing", "banking");
    });

    it("switches in place outside industry pages", () =>
    {
        renderAt("/security");
        select("legal");
        expectState("/security", "legal");
    });

    describe.runIf(INDUSTRY_PAGES_ENABLED)("with industry pages", () =>
    {
        it("lets the industry route win over the stored profile and persists it", () =>
        {
            localStorage.setItem(INDUSTRY_STORAGE_KEY, "legal");
            renderAt("/industries/healthcare");
            expectState("/industries/healthcare", "healthcare");
        });

        it("follows navigation between industry routes", () =>
        {
            renderAt("/industries/healthcare");
            goTo("/industries/accounting");
            expectState("/industries/accounting", "accounting");
            goTo("/");
            expectState("/", "accounting");
        });

        it("navigates to the matching page when another industry is selected", () =>
        {
            renderAt("/industries/legal");
            select("real-estate");
            expectState("/industries/real-estate", "real-estate");
        });

        it("returns home when all industries is selected on an industry page", () =>
        {
            renderAt("/industries/legal");
            select("general");
            expectState("/", "general");
        });
    });

    it.skipIf(INDUSTRY_PAGES_ENABLED)("keeps the stored profile on an offline industry address", () =>
    {
        localStorage.setItem(INDUSTRY_STORAGE_KEY, "legal");
        renderAt("/industries/healthcare");
        expectState("/industries/healthcare", "legal");
    });

    it("keeps working for the session when storage is unavailable", () =>
    {
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() =>
        {
            throw new DOMException("blocked");
        });
        renderAt("/");
        select("banking");
        expect(screen.getByText("/ banking banking")).toBeTruthy();

        vi.restoreAllMocks();
        act(() => setStoredIndustry("general"));
        expectState("/", "general");
    });
});
