import {act, cleanup, renderHook} from "@testing-library/react";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {useWorkspaceDemoWalkthrough} from "./useWorkspaceDemoWalkthrough.ts";
import {WORKSPACE_BEATS} from "./workspaceDemoBeats.ts";

const LOOP_DURATION = WORKSPACE_BEATS.reduce((total, beat) => total + beat.duration, 0);

const setup = (isVisible = true, prefersReducedMotion = false) => renderHook(
    (options) => useWorkspaceDemoWalkthrough(options),
    {initialProps: {isVisible, prefersReducedMotion}},
);

const advance = (duration: number) => act(() => vi.advanceTimersByTime(duration));

describe("useWorkspaceDemoWalkthrough", () =>
{
    beforeEach(() => vi.useFakeTimers());

    afterEach(() =>
    {
        cleanup();
        vi.useRealTimers();
    });

    it("plays every beat in order and loops", () =>
    {
        const {result} = setup();
        WORKSPACE_BEATS.forEach((beat) =>
        {
            expect(result.current.beat).toEqual(beat);
            advance(beat.duration);
        });
        expect(result.current.beat).toEqual(WORKSPACE_BEATS[0]);
    });

    it("runs for about eighteen seconds and covers all five tabs", () =>
    {
        expect(LOOP_DURATION).toBe(18000);
        expect(new Set(WORKSPACE_BEATS.map((beat) => beat.tab)).size).toBe(5);
    });

    it.each(["documents", "details", "information-requests", "workflow", "audit"] as const)(
        "opens the %s tab and pauses",
        (tab) =>
        {
            const {result} = setup();
            act(() => result.current.selectTab(tab));
            const selectedBeat = result.current.beat;
            advance(LOOP_DURATION);
            expect(result.current.beat.tab).toBe(tab);
            expect(result.current.beat).toBe(selectedBeat);
            expect(result.current.isPlaying).toBe(false);
        },
    );

    it("continues to the webhook after a decision", () =>
    {
        const {result} = setup();
        act(() => result.current.selectTab("workflow"));
        expect(result.current.beat.decisionStatus).toBe("pending");
        act(() => result.current.decide("rejected"));
        expect(result.current.beat.decisionStatus).toBe("complete");
        expect(result.current.decision).toBe("rejected");
        advance(result.current.beat.duration);
        expect(result.current.beat.webhookStatus).toBe("running");
        advance(result.current.beat.duration);
        expect(result.current.beat.webhookStatus).toBe("delivered");
    });

    it("shows a different decision on the next loop", () =>
    {
        const {result} = setup();
        const playLoop = () => WORKSPACE_BEATS.forEach((beat) => advance(beat.duration));
        expect(result.current.decision).toBe("approved");
        playLoop();
        expect(result.current.decision).toBe("rejected");
        playLoop();
        expect(result.current.decision).toBe("approved");
    });

    it("toggles playback and replays from the start", () =>
    {
        const {result} = setup();
        advance(WORKSPACE_BEATS[0].duration);
        act(() => result.current.togglePlayback());
        advance(LOOP_DURATION);
        expect(result.current.beat).toBe(WORKSPACE_BEATS[1]);
        act(() => result.current.togglePlayback());
        expect(result.current.isPlaying).toBe(true);
        act(() => result.current.replay());
        expect(result.current.beat).toBe(WORKSPACE_BEATS[0]);
    });

    it("stays still for reduced motion until play is pressed", () =>
    {
        const {result} = setup(true, true);
        advance(LOOP_DURATION);
        expect(result.current.beat).toBe(WORKSPACE_BEATS[0]);
        expect(result.current.isPlaying).toBe(false);
        act(() => result.current.togglePlayback());
        advance(WORKSPACE_BEATS[0].duration);
        expect(result.current.beat).toBe(WORKSPACE_BEATS[1]);
    });

    it("holds its place while off screen", () =>
    {
        const {result, rerender} = setup(false);
        advance(LOOP_DURATION);
        expect(result.current.beat).toBe(WORKSPACE_BEATS[0]);
        rerender({isVisible: true, prefersReducedMotion: false});
        advance(WORKSPACE_BEATS[0].duration);
        expect(result.current.beat).toBe(WORKSPACE_BEATS[1]);
    });
});
