/** @vitest-environment jsdom */
import {afterEach, beforeAll, describe, expect, it, vi} from "vitest";
import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import {Button, MessageBarActions, MessageBarBody} from "@fluentui/react-components";
import DismissibleMessageBar from "./DismissibleMessageBar.tsx";

describe("DismissibleMessageBar", () =>
{
    beforeAll(() => vi.stubGlobal("ResizeObserver", class {
        observe() {}
        unobserve() {}
        disconnect() {}
    }));
    afterEach(cleanup);

    it("hides the message and calls onDismiss when dismissed", () =>
    {
        const onDismiss = vi.fn();
        render(
            <DismissibleMessageBar id={"notice"}
                                   onDismiss={onDismiss}>
                <MessageBarBody id={"notice-body"}>Something failed</MessageBarBody>
            </DismissibleMessageBar>,
        );

        fireEvent.click(screen.getByRole("button", {name: "Dismiss"}));

        expect(onDismiss).toHaveBeenCalledOnce();
        expect(screen.queryByText("Something failed")).toBeNull();
    });

    it("shows the message again when its reset key changes", () =>
    {
        const renderBar = (message: string) => (
            <DismissibleMessageBar id={"notice"}
                                   resetKey={message}>
                <MessageBarBody id={"notice-body"}>{message}</MessageBarBody>
            </DismissibleMessageBar>
        );
        const {rerender} = render(renderBar("First problem"));

        fireEvent.click(screen.getByRole("button", {name: "Dismiss"}));
        rerender(renderBar("First problem"));
        expect(screen.queryByText("First problem")).toBeNull();

        rerender(renderBar("Second problem"));
        expect(screen.getByText("Second problem")).toBeTruthy();
    });

    it("keeps existing actions and adds a single dismiss button", () =>
    {
        render(
            <DismissibleMessageBar id={"notice"}>
                <MessageBarBody id={"notice-body"}>Review needed</MessageBarBody>
                <MessageBarActions id={"notice-actions"}>
                    <Button id={"notice-retry"}>Retry</Button>
                </MessageBarActions>
            </DismissibleMessageBar>,
        );

        expect(screen.getByRole("button", {name: "Retry"})).toBeTruthy();
        expect(screen.getAllByRole("button", {name: "Dismiss"})).toHaveLength(1);
    });
});
