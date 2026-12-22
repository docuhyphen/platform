import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../shared.ts";
import {howItWorksStepTimelineSharedStyles} from "./HowItWorksStepTimelineSharedStyles.tsx";

const connectorReveal = {
    from: {transform: "scaleX(0)"},
    to: {transform: "scaleX(1)"},
};

export const useHowItWorksStepTimelineStyles = makeStyles({
    stepTimeline: {
        position: "relative",
        display: "flex",
        alignItems: "center",
        marginBottom: tokens.spacingVerticalM,

        [BREAKPOINT_MOBILE]: {
            width: "100%",
        },

        "@media (prefers-reduced-motion: reduce)": {
            width: "100%",
        },
    },

    stepProgressBar: {
        position: "relative",
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
        minWidth: 0,
        marginLeft: tokens.spacingHorizontalM,

        [BREAKPOINT_MOBILE]: {
            display: "none",
        },
    },

    lastStepProgressTrack: howItWorksStepTimelineSharedStyles.lastStepProgressTrack,

    connectorVisible: {
        "@media (prefers-reduced-motion: no-preference)": {
            animationName: connectorReveal,
            animationDuration: "600ms",
            animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            animationFillMode: "both",
        },
    },

    stepCompletionDot: {
        ...howItWorksStepTimelineSharedStyles.completionDot,

        [BREAKPOINT_MOBILE]: {
            display: "none",
        },
    },

    stepCompletionDotVisible: howItWorksStepTimelineSharedStyles.stepCompletionDotVisible,
});
