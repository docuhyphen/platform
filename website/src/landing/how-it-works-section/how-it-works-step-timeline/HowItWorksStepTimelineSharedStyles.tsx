import {tokens} from "@fluentui/react-components";
import type {GriffelStyle} from "@fluentui/react-components";

const endDotPulse = {
    "0%, 100%": {transform: "scale(1)"},
    "50%": {transform: "scale(1.18)"},
};

export const howItWorksStepTimelineSharedStyles = {
    lastStepProgressTrack: {
        minWidth: "3.5rem",
    },

    completionDot: {
        width: "0.5rem",
        height: "0.5rem",
        marginLeft: tokens.spacingHorizontalM,
        opacity: 0,
        backgroundColor: tokens.colorBrandBackground,
        borderRadius: tokens.borderRadiusCircular,
        transform: "scale(0.7)",
    },

    stepCompletionDotVisible: {
        opacity: 1,
        transform: "scale(1)",
        animationName: endDotPulse,
        animationDuration: "3.8s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",

        "@media (prefers-reduced-motion: reduce)": {
            animationName: "none",
        },
    },
} satisfies Record<string, GriffelStyle>;
