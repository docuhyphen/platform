import {makeStyles} from "@fluentui/react-components";
import {stationLoop} from "../sceneMotion.ts";

export const useReviewBoothStyles = makeStyles({
    scan: {
        ...stationLoop,
        animationTimingFunction: "ease-in-out",
        animationName: {
            "0%": {opacity: 0, transform: "translateY(0px)"},
            "38%": {opacity: 0, transform: "translateY(0px)"},
            "42%": {opacity: 1},
            "78%": {opacity: 1, transform: "translateY(100px)"},
            "82%": {opacity: 0, transform: "translateY(100px)"},
            "100%": {opacity: 0, transform: "translateY(100px)"},
        },
    },

    emblem: {
        ...stationLoop,
        transformBox: "fill-box",
        transformOrigin: "bottom",
        animationTimingFunction: "ease-out",
        animationName: {
            "0%": {transform: "scale(1)"},
            "78%": {transform: "scale(1)"},
            "86%": {transform: "scale(1.12)"},
            "100%": {transform: "scale(1)"},
        },
    },
});
