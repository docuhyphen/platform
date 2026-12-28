import {REDUCED_MOTION} from "../../shared.ts";

export const PAGE_SPACING = 240;
export const PAGE_COUNT = 4;
const PERIOD_SECONDS = 4;
const STILL_FRAME_SECONDS = 2.4;

export const MOVE_EASING = "cubic-bezier(0.65, 0, 0.2, 1)";

export const pageDelay = (index: number): string => `${-(index * PERIOD_SECONDS + STILL_FRAME_SECONDS)}s`;

export const lifePercent = (stage: number, progress: number): string => `${((stage + progress) / PAGE_COUNT) * 100}%`;

const stillFrameLoop = (seconds: number) => ({
    animationDuration: `${seconds}s`,
    animationIterationCount: "infinite",
    animationPlayState: "var(--exchange-line-play-state, paused)",

    [REDUCED_MOTION]: {
        animationDuration: `${seconds}s !important`,
        animationIterationCount: "infinite !important",
        animationPlayState: "paused",
    },
} as const);

export const stationLoop = {
    ...stillFrameLoop(PERIOD_SECONDS),
    animationDelay: `${-STILL_FRAME_SECONDS}s`,
} as const;

export const pageLoop = stillFrameLoop(PERIOD_SECONDS * PAGE_COUNT);
