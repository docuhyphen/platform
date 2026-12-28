import {useCallback, useEffect, useState} from "react";
import type {
    WorkflowDecision,
    WorkspacePlayback,
    WorkspaceTab,
    WorkspaceWalkthroughOptions,
    WorkspaceWalkthroughState,
} from "../../../model/workspaceDemoModels.ts";
import {BEAT_INDEX_BY_TAB, DECIDED_BEAT_INDEX, PENDING_DECISION_BEAT_INDEX, WORKSPACE_BEATS} from "./workspaceDemoBeats.ts";

export function useWorkspaceDemoWalkthrough(
    {isVisible, prefersReducedMotion}: WorkspaceWalkthroughOptions,
): WorkspaceWalkthroughState
{
    const [beatIndex, setBeatIndex] = useState(0);
    const [decision, setDecision] = useState<WorkflowDecision>("approved");
    const [playback, setPlayback] = useState<WorkspacePlayback>("auto");
    const isPlaying = playback === "playing" || (playback === "auto" && !prefersReducedMotion);
    const beat = WORKSPACE_BEATS[beatIndex];

    useEffect(() =>
    {
        if (!isPlaying || !isVisible) return;

        const timer = setTimeout(
            () =>
            {
                const nextIndex = (beatIndex + 1) % WORKSPACE_BEATS.length;
                setBeatIndex(nextIndex);
                if (nextIndex === 0) setDecision((current) => current === "approved" ? "rejected" : "approved");
            },
            WORKSPACE_BEATS[beatIndex].duration,
        );
        return () => clearTimeout(timer);
    }, [beatIndex, isPlaying, isVisible]);

    const moveTo = useCallback((index: number, nextPlayback: WorkspacePlayback) =>
    {
        setBeatIndex(index);
        setPlayback(nextPlayback);
    }, []);

    return {
        beat,
        decision,
        pointerTargetId: beatIndex === PENDING_DECISION_BEAT_INDEX
            ? `workspace-decision-${decision}`
            : beat.pointerTargetId,
        isPlaying,
        selectTab: (tab: WorkspaceTab) => moveTo(BEAT_INDEX_BY_TAB[tab], "paused"),
        decide: (nextDecision: WorkflowDecision) =>
        {
            setDecision(nextDecision);
            moveTo(DECIDED_BEAT_INDEX, "playing");
        },
        togglePlayback: () => setPlayback(isPlaying ? "paused" : "playing"),
        replay: () => moveTo(0, "playing"),
    };
}
