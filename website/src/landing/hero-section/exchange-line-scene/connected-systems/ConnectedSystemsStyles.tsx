import {makeStyles} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";
import {stationLoop} from "../sceneMotion.ts";

export const useConnectedSystemsStyles = makeStyles({
    cable: {
        fill: "none",
        stroke: brandVariants[150],
        strokeWidth: "5px",
        strokeLinecap: "round",
        strokeLinejoin: "round",
    },

    signal: {
        ...stationLoop,
        fill: "none",
        stroke: brandVariants[120],
        strokeWidth: "5px",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeDasharray: "34 200",
        animationTimingFunction: "ease-in-out",
        animationName: {
            "0%": {opacity: 0, strokeDashoffset: "34"},
            "44%": {opacity: 0, strokeDashoffset: "34"},
            "48%": {opacity: 1},
            "72%": {opacity: 1, strokeDashoffset: "-100"},
            "73%": {opacity: 0, strokeDashoffset: "-100"},
            "100%": {opacity: 0, strokeDashoffset: "-100"},
        },
    },

    glow: {
        ...stationLoop,
        animationTimingFunction: "ease-out",
        animationName: {
            "0%": {opacity: 0},
            "68%": {opacity: 0},
            "76%": {opacity: 1},
            "100%": {opacity: 0},
        },
    },
});
