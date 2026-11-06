/** @vitest-environment jsdom */
import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import {MemoryRouter, useLocation} from "react-router-dom";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {
    InformationRequestAvailability,
    useInformationRequestAvailability,
} from "../../../information-requests/capabilities/useInformationRequestAvailability.ts";
import {Capability} from "../../../models/models.tsx";
import OperationsNavigation from "./OperationsNavigation.tsx";

const mockHasCapability = vi.fn();
const mockSession = vi.fn();

vi.mock("../../../../context/AuthContext.tsx", () => ({
    useAuth: () => ({
        currentSession: mockSession(),
        hasCapability: mockHasCapability,
    }),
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

const CurrentPath = () =>
{
    const location = useLocation();
    return <span>{location.pathname}</span>;
};

const renderNavigation = () => render(
    <MemoryRouter>
        <OperationsNavigation/>
        <CurrentPath/>
    </MemoryRouter>,
);

describe("OperationsNavigation", () =>
{
    beforeEach(() =>
    {
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability());
        mockHasCapability.mockReturnValue(false);
    });

    afterEach(() =>
    {
        cleanup();
        vi.clearAllMocks();
    });

    it("opens the operations queue for a personal owner", () =>
    {
        mockSession.mockReturnValue({activeOrganizationId: null});
        renderNavigation();

        fireEvent.click(screen.getByLabelText("Information Request operations"));

        expect(screen.getByText("/information-request-operations")).toBeTruthy();
    });

    it("shows inside an organization only to members who may read its operations", () =>
    {
        mockSession.mockReturnValue({activeOrganizationId: "organization-a"});
        renderNavigation();
        expect(screen.queryByLabelText("Information Request operations")).toBeNull();
        cleanup();

        mockHasCapability.mockImplementation((capability: Capability) =>
            capability === Capability.INFORMATION_REQUEST_OPERATIONS_READ);
        renderNavigation();
        expect(screen.getByLabelText("Information Request operations")).toBeTruthy();
    });

    it("stays hidden from every member of an organization whose plan has Information Requests turned off", () =>
    {
        mockSession.mockReturnValue({activeOrganizationId: "organization-a"});
        mockHasCapability.mockReturnValue(true);
        vi.mocked(useInformationRequestAvailability)
            .mockReturnValue(availability({ownerEnabled: false, workspaceEnabled: false}));
        renderNavigation();

        expect(screen.queryByLabelText("Information Request operations")).toBeNull();
    });

    it("stays hidden for a person whose plan has no Information Requests, or while the plan is unknown", () =>
    {
        mockSession.mockReturnValue({activeOrganizationId: null});
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability({ownerEnabled: false}));
        renderNavigation();
        expect(screen.queryByLabelText("Information Request operations")).toBeNull();
        cleanup();

        vi.mocked(useInformationRequestAvailability)
            .mockReturnValue(availability({known: false, ownerEnabled: false}));
        renderNavigation();
        expect(screen.queryByLabelText("Information Request operations")).toBeNull();
    });
});
