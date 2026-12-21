/** @vitest-environment jsdom */
import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import ExchangeDetailedViewDialog from "./ExchangeDetailedViewDialog.tsx";

afterEach(cleanup);

it("presents read-only Exchange details as a modal that can be dismissed with Escape", () => {
    const onDismiss = vi.fn();
    render(
        <ExchangeDetailedViewDialog
            isOpen={true}
            onDismiss={onDismiss}
            exchange={{
                id: "exchange-1",
                name: "Record review",
                createdDate: "2026-01-01T00:00:00Z",
                lastActivity: "2026-01-01T00:00:00Z",
                endDate: "2026-02-01T00:00:00Z",
            }}
        />,
    );

    expect(screen.getByRole("dialog", {name: "Exchange details"})).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("button", {name: "Close"}), {key: "Escape"});
    expect(onDismiss).toHaveBeenCalledOnce();
});
