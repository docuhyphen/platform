/** @vitest-environment jsdom */
import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import AccessPermissionsPanel from "./AccessPermissionsPanel.tsx";

vi.mock("../exchange-access-panel/ExchangeAccessPanel.tsx", () => ({
    default: ({onAddPerson}: {onAddPerson: () => void}) => (
        <button id={"test-add-person"}
                onClick={onAddPerson}>
            Add person
        </button>
    ),
}));

afterEach(cleanup);

it("keeps Add person available while document permissions are collapsed or expanded", () => {
    const onAddPerson = vi.fn();
    render(
        <AccessPermissionsPanel
            exchangeId={"exchange-1"}
            allowDocumentAddition={false}
            setAllowDocumentAddition={vi.fn()}
            allowDocumentDeletion={false}
            setAllowDocumentDeletion={vi.fn()}
            allowDocumentDownload={false}
            setAllowDocumentDownload={vi.fn()}
            allowDocumentUpdate={false}
            setAllowDocumentUpdate={vi.fn()}
            allowDocumentUpload={false}
            setAllowDocumentUpload={vi.fn()}
            setAllowedDownloadFormats={vi.fn()}
            onAddPerson={onAddPerson}
        />,
    );

    const permissions = screen.getByRole("button", {name: "Document permissions"});
    expect(permissions.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(screen.getByRole("button", {name: "Add person"}));

    fireEvent.click(permissions);
    expect(screen.getByRole("switch", {name: "Allow document additions"})).toBeTruthy();
    fireEvent.click(screen.getByRole("button", {name: "Add person"}));

    expect(onAddPerson).toHaveBeenCalledTimes(2);
});
