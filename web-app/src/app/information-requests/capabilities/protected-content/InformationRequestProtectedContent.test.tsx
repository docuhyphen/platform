/** @vitest-environment jsdom */
import {cleanup, render, screen} from "@testing-library/react";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import {afterEach, describe, expect, it, vi} from "vitest";
import {
    InformationRequestAvailability,
    InformationRequestAvailabilityGate,
    useInformationRequestAvailability,
} from "../useInformationRequestAvailability.ts";
import InformationRequestProtectedContent from "./InformationRequestProtectedContent.tsx";

vi.mock("../useInformationRequestAvailability.ts", () => ({
    useInformationRequestAvailability: vi.fn(),
}));

const availability = (overrides: Partial<InformationRequestAvailability>): InformationRequestAvailability => ({
    known: true,
    ownerEnabled: true,
    workspaceEnabled: true,
    ...overrides,
});

const renderGuard = (requires: InformationRequestAvailabilityGate) => render(
    <MemoryRouter initialEntries={["/protected"]}>
        <Routes>
            <Route path={"/protected"}
                   element={
                       <InformationRequestProtectedContent requires={requires}
                                                           element={<div>Protected page</div>}/>
                   }/>
            <Route path={"/exchanges"}
                   element={<div>Exchanges page</div>}/>
        </Routes>
    </MemoryRouter>,
);

describe("InformationRequestProtectedContent", () =>
{
    afterEach(() =>
    {
        cleanup();
        vi.clearAllMocks();
    });

    it("opens the page while Information Requests are on for what it needs", () =>
    {
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability({}));
        renderGuard("ownerEnabled");

        expect(screen.getByText("Protected page")).toBeTruthy();
    });

    it("sends an owner page back to the Exchanges when the owner has Information Requests turned off", () =>
    {
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability({ownerEnabled: false}));
        renderGuard("ownerEnabled");

        expect(screen.getByText("Exchanges page")).toBeTruthy();
        expect(screen.queryByText("Protected page")).toBeNull();
    });

    it("keeps a workspace page open to a person whose own plan has none, and closes it for a turned off organization", () =>
    {
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability({ownerEnabled: false}));
        renderGuard("workspaceEnabled");
        expect(screen.getByText("Protected page")).toBeTruthy();
        cleanup();

        vi.mocked(useInformationRequestAvailability)
            .mockReturnValue(availability({ownerEnabled: false, workspaceEnabled: false}));
        renderGuard("workspaceEnabled");
        expect(screen.getByText("Exchanges page")).toBeTruthy();
    });

    it("leaves the page to wait for its own workspace while the subscription is unknown", () =>
    {
        vi.mocked(useInformationRequestAvailability)
            .mockReturnValue(availability({known: false, ownerEnabled: false}));
        renderGuard("ownerEnabled");

        expect(screen.getByText("Protected page")).toBeTruthy();
    });
});
