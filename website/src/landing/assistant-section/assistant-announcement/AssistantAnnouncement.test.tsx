import {FluentProvider} from "@fluentui/react-components";
import {act, cleanup, fireEvent, render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {StoryProfileProvider} from "../../../context/StoryProfileContext.tsx";
import {stubLayoutObservers, stubMatchMedia} from "../../../test/browserStubs.ts";
import {lightTheme} from "../../../theme.ts";
import {ASSISTANT_HEADLINE, ASSISTANT_INVITATION} from "../assistantCopy.ts";
import {AssistantAnnouncement} from "./AssistantAnnouncement.tsx";
import {resetAnnouncementSession} from "./announcementStorage.ts";

const renderAnnouncement = () => render(
    <FluentProvider theme={lightTheme}>
        <MemoryRouter>
            <StoryProfileProvider>
                <AssistantAnnouncement/>
            </StoryProfileProvider>
        </MemoryRouter>
    </FluentProvider>,
);

const wait = (duration: number) => act(() => vi.advanceTimersByTime(duration));
const isShown = () => screen.queryByText(ASSISTANT_INVITATION) !== null;
const isDialogOpen = () => screen.queryByText(ASSISTANT_HEADLINE) !== null;

describe("AssistantAnnouncement", () =>
{
    beforeEach(() =>
    {
        localStorage.clear();
        resetAnnouncementSession();
        window.location.hash = "";
        stubMatchMedia((query) => query.includes("reduced-motion"));
        stubLayoutObservers();
        vi.useFakeTimers();
    });

    afterEach(() =>
    {
        cleanup();
        vi.useRealTimers();
        vi.unstubAllGlobals();
        document.body.replaceChildren();
    });

    it("invites after a few seconds and not before", () =>
    {
        renderAnnouncement();
        wait(7000);
        expect(isShown()).toBe(false);
        wait(1500);
        expect(isShown()).toBe(true);
    });

    it("invites early once the visitor has scrolled and paused", () =>
    {
        renderAnnouncement();
        vi.stubGlobal("scrollY", window.innerHeight * 2);
        fireEvent.scroll(window);
        wait(400);
        expect(isShown()).toBe(false);
        wait(1000);
        expect(isShown()).toBe(true);
    });

    it("waits while another dialog is open", () =>
    {
        const otherDialog = document.createElement("div");
        otherDialog.setAttribute("role", "dialog");
        document.body.append(otherDialog);
        renderAnnouncement();
        wait(12000);
        expect(isShown()).toBe(false);
        otherDialog.remove();
        wait(1000);
        expect(isShown()).toBe(true);
    });

    it("stays away after a jump to a section", () =>
    {
        window.location.hash = "home-contact-info";
        renderAnnouncement();
        wait(12000);
        expect(isShown()).toBe(false);
    });

    it("opens the dialog only when asked", () =>
    {
        renderAnnouncement();
        wait(9000);
        expect(isDialogOpen()).toBe(false);
        fireEvent.click(screen.getByText(ASSISTANT_INVITATION));
        expect(isDialogOpen()).toBe(true);
        expect(isShown()).toBe(false);
    });

    it("leaves on its own unless the visitor is using it", () =>
    {
        renderAnnouncement();
        wait(8500);
        const invitation = screen.getByRole("complementary");
        fireEvent.pointerEnter(invitation);
        wait(20000);
        expect(isShown()).toBe(true);
        fireEvent.pointerLeave(invitation);
        wait(12500);
        expect(isShown()).toBe(false);
        expect(isDialogOpen()).toBe(false);
    });

    it("appears once per visitor", () =>
    {
        renderAnnouncement();
        wait(9000);
        expect(isShown()).toBe(true);
        cleanup();
        resetAnnouncementSession();
        renderAnnouncement();
        wait(12000);
        expect(isShown()).toBe(false);
    });
});
