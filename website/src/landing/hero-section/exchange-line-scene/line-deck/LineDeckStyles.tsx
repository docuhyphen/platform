import {makeStyles, tokens} from "@fluentui/react-components";
import {brandVariants} from "../../../../theme.ts";
import {MOVE_EASING, PAGE_SPACING, stationLoop} from "../sceneMotion.ts";

export const useLineDeckStyles = makeStyles({
    stageLabel: {
        fill: brandVariants[80],
        fontFamily: tokens.fontFamilyBase,
        fontSize: "24px",
        fontWeight: tokens.fontWeightBold,
        letterSpacing: "-0.01em",
    },

    chevrons: {
        ...stationLoop,
        fill: "none",
        stroke: brandVariants[130],
        strokeWidth: "4px",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        animationName: {
            "0%": {
                transform: "translateX(0px)",
                animationTimingFunction: MOVE_EASING,
            },
            "40%": {transform: `translateX(${PAGE_SPACING}px)`},
            "100%": {transform: `translateX(${PAGE_SPACING}px)`},
        },
    },
});
