/** @vitest-environment jsdom */
import {act, cleanup, fireEvent, render, screen} from "@testing-library/react";
import {afterEach, beforeAll, beforeEach, describe, expect, it, vi} from "vitest";
import {createBlueprint} from "../../../../services/blueprintService.ts";
import {
    InformationRequestAvailability,
    useInformationRequestAvailability,
} from "../../../information-requests/capabilities/useInformationRequestAvailability.ts";
import {BlueprintScope} from "../../../models/models.tsx";
import BlueprintEditorDialog from "./BlueprintEditorDialog.tsx";

vi.mock("../../../../services/blueprintService.ts", () => ({createBlueprint: vi.fn(), updateBlueprint: vi.fn()}));
vi.mock("../../../../services/variableService.ts", () => ({getAvailableVariables: vi.fn(async () => [])}));
vi.mock("../blueprint-business-fields-tab/BlueprintBusinessFieldsTab.tsx", () => ({default: (): null => null}));
vi.mock("../blueprint-information-request-tab/BlueprintInformationRequestTab.tsx", () => ({default: (): null => null}));
vi.mock("../../../exchange-initiation/components/document-library-picker/DocumentLibraryPicker.tsx", () => ({default: (): null => null}));
vi.mock("../../../information-requests/capabilities/useInformationRequestAvailability.ts", () => ({
    useInformationRequestAvailability: vi.fn(),
}));

const availability = (ownerEnabled: boolean): InformationRequestAvailability => ({
    known: true,
    ownerEnabled,
    workspaceEnabled: ownerEnabled,
});

const renderEditor = (scope: BlueprintScope) => render(<BlueprintEditorDialog open={true}
                                                                              onClose={vi.fn()}
                                                                              onSaved={vi.fn()}
                                                                              scope={scope}/>);

const informationRequestTab = () => screen.queryByRole("tab", {name: "Information Request"});

describe("saving a Blueprint", () => {
    beforeAll(() => {
        vi.stubGlobal("ResizeObserver", class {
            observe() {
            }

            unobserve() {
            }

            disconnect() {
            }
        });
    });

    beforeEach(() => {
        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability(true));
    });

    afterEach(cleanup);

    it("keeps the required name visible while optional Exchange details start collapsed", () => {
        renderEditor("ORG");

        const name = screen.getByRole("textbox", {name: "Blueprint name"});
        const details = screen.getByRole("button", {name: "Exchange details"});
        expect(details.getAttribute("aria-expanded")).toBe("false");
        expect(screen.queryByRole("textbox", {name: "Exchange Name"})).toBeNull();

        fireEvent.click(details);
        expect(details.getAttribute("aria-expanded")).toBe("true");
        expect(screen.getByRole("textbox", {name: "Exchange Name"})).toBeTruthy();

        fireEvent.click(details);
        expect(details.getAttribute("aria-expanded")).toBe("false");
        expect(screen.getByRole("textbox", {name: "Blueprint name"})).toBe(name);
    });

    it("shows the reason the server gives for refusing the save", async () => {
        vi.mocked(createBlueprint).mockRejectedValueOnce({
            errorMessage: "Information request template version 2 has been retired; select a currently published version",
            reasonCode: "INFORMATION_REQUEST_TEMPLATE_VERSION_RETIRED",
        });
        renderEditor("ORG");

        fireEvent.change(document.querySelector("#input-blueprint-name") as HTMLInputElement, {target: {value: "Record collection"}});
        await act(async () => {
            fireEvent.click(screen.getByRole("button", {name: "Create blueprint"}));
        });

        expect(await screen.findByText(
            "Information request template version 2 has been retired; select a currently published version",
        )).toBeTruthy();
    });

    it("offers no Information Request tab while the owner has Information Requests turned off", () => {
        renderEditor("ORG");
        expect(informationRequestTab()).toBeTruthy();
        cleanup();

        vi.mocked(useInformationRequestAvailability).mockReturnValue(availability(false));
        renderEditor("ORG");
        expect(informationRequestTab()).toBeNull();
        cleanup();

        renderEditor("APP");
        expect(informationRequestTab()).toBeTruthy();
    });
});
