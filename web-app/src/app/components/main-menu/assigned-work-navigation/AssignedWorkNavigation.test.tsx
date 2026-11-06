/** @vitest-environment jsdom */
import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {
    InformationRequestAvailability,
    useInformationRequestAvailability,
} from "../../../information-requests/capabilities/useInformationRequestAvailability.ts";
import {
    useInformationRequestCapabilities
} from "../../../information-requests/capabilities/useInformationRequestCapabilities.ts";
import {
    capabilitiesWithoutTheFeature,
    informationRequestCapabilities,
} from "../../../information-requests/shared/testing/capabilityFixtures.ts";
import AssignedWorkNavigation from "./AssignedWorkNavigation.tsx";

vi.mock("../../../information-requests/capabilities/useInformationRequestCapabilities.ts", () => ({
    useInformationRequestCapabilities: vi.fn(),
}));
vi.mock("../../../information-requests/capabilities/useInformationRequestAvailability.ts", () => ({
    useInformationRequestAvailability: vi.fn(),
}));

const availability = (overrides: Partial<InformationRequestAvailability> = {}): InformationRequestAvailability => ({
    known: true,
    ownerEnabled: true,
    workspaceEnabled: true,
    ...overrides,
});

const renderNavigation = () => render(
    <MemoryRouter initialEntries={["/exchanges"]}>
        <Routes>
            <Route path={"/exchanges"}
                   element={<AssignedWorkNavigation/>}/>
            <Route path={"/information-request-assignments"}
                   element={<p>Assigned work</p>}/>
        </Routes>
    </MemoryRouter>,
);

const assignedLink = () => screen.queryByRole("button", {name: "Assigned to you"});

describe("AssignedWorkNavigation", () =>
{
    beforeEach(() => {
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability());
    });

    afterEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    it("opens the work assigned to a caller who holds a party role", async () =>
    {
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability({ownerEnabled: false}));
        vi.mocked(useInformationRequestCapabilities).mockReturnValue(capabilitiesWithoutTheFeature({assignedWork: true}));
        renderNavigation();

        fireEvent.click(assignedLink()!);

        expect(await screen.findByText("Assigned work")).toBeTruthy();
    });

    it("stays hidden while the capabilities are unknown or the caller has no assigned work", () =>
    {
        vi.mocked(useInformationRequestCapabilities).mockReturnValue(null);
        renderNavigation();
        expect(assignedLink()).toBeNull();
        cleanup();

        vi.mocked(useInformationRequestCapabilities).mockReturnValue(informationRequestCapabilities({assignedWork: false}));
        renderNavigation();
        expect(assignedLink()).toBeNull();
    });

    it("stays hidden in an organization workspace whose plan has Information Requests turned off", () => {
        vi.mocked(useInformationRequestAvailability)
            .mockReturnValue(availability({ownerEnabled: false, workspaceEnabled: false}));
        vi.mocked(useInformationRequestCapabilities).mockReturnValue(informationRequestCapabilities({assignedWork: true}));
        renderNavigation();

        expect(assignedLink()).toBeNull();
    });
});
