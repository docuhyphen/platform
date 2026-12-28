import {makeStyles} from "@fluentui/react-components";
import {brandVariants} from "../../../theme.ts";
import {REDUCED_MOTION} from "../../shared.ts";

export const TOOL_ROWS = [8, 29, 50, 71, 92] as const;

export const toolPath = (row: number) => `M0 ${row}C55 ${row} 45 50 100 50`;

const travelFrom = (row: number, animationDelay: string) => ({
    offsetPath: `path("${toolPath(row)}")`,
    animationDelay,
});

export const useToolDotStyles = makeStyles({
    dot: {
        stroke: brandVariants[120],
        opacity: 0,
        offsetRotate: "0deg",
        animationName: [
            {
                "0%": {offsetDistance: "0%"},
                "28%": {offsetDistance: "100%"},
                "100%": {offsetDistance: "100%"},
            },
            {
                "0%": {opacity: 0},
                "4%": {opacity: 1},
                "26%": {opacity: 1},
                "28%": {opacity: 0},
                "100%": {opacity: 0},
            },
        ],
        animationDuration: "8s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",

        [REDUCED_MOTION]: {
            animationName: "none",
        },
    },

    8: travelFrom(8, "0s"),
    29: travelFrom(29, "4.8s"),
    50: travelFrom(50, "1.6s"),
    71: travelFrom(71, "6.4s"),
    92: travelFrom(92, "3.2s"),
});
