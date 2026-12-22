import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../shared.ts";

const activityPulse = {
    "0%, 12%, 100%": {boxShadow: tokens.shadow4, opacity: 0.6, transform: "scale(1)"},
    "5%": {boxShadow: tokens.shadow16, opacity: 1, transform: "scale(1.04)"},
};

const eventReveal = {
    "0%, 55%, 100%": {opacity: 0, transform: "translateY(0.5rem) scale(0.96)"},
    "60%, 78%": {opacity: 1, transform: "translateY(0) scale(1)"},
};

export const useExchangeOrchestrationCanvasStyles = makeStyles({
    canvas: {
        position: "relative",
        width: "100%",
        minWidth: 0,
        height: "34rem",
        isolation: "isolate",

        "@media (prefers-reduced-motion: reduce)": {
            "& *": {
                animationDuration: "0.01ms !important",
                animationIterationCount: "1 !important",
            },
        },

        [BREAKPOINT_MOBILE]: {
            maxWidth: "34rem",
            height: "31rem",
            margin: "0 auto",
        },
    },

    node: {
        position: "absolute",
        zIndex: 2,
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground1,
        color: tokens.colorNeutralForeground2,
        boxShadow: tokens.shadow4,
        whiteSpace: "nowrap",
        animationName: activityPulse,
        animationDuration: "12s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",

        "& svg": {
            color: tokens.colorBrandForeground1,
        },

        [BREAKPOINT_MOBILE]: {
            zIndex: 4,
            gap: tokens.spacingHorizontalXXS,
            padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalXS}`,
            fontSize: tokens.fontSizeBase100,

            "& svg": {
                width: "0.875rem",
                height: "0.875rem",
            },
        },
    },

    nodeParticipants: {
        top: "4%",
        left: "2%",
        animationDelay: "0s",

        [BREAKPOINT_MOBILE]: {top: "15%"},
    },
    nodeDocuments: {
        top: "3%",
        right: "2%",
        animationDelay: "2s",

        [BREAKPOINT_MOBILE]: {top: "15%"},
    },
    nodeWorkflows: {
        top: "43%",
        right: "-2%",
        animationDelay: "4s",

        [BREAKPOINT_MOBILE]: {top: "39%"},
    },
    nodeNotifications: {
        bottom: "5%",
        right: "3%",
        animationDelay: "6s",

        [BREAKPOINT_MOBILE]: {bottom: "15%"},
    },
    nodeAudit: {
        bottom: "4%",
        left: "4%",
        animationDelay: "8s",

        [BREAKPOINT_MOBILE]: {bottom: "15%"},
    },
    nodeIntegrations: {
        top: "43%",
        left: "-2%",
        animationDelay: "10s",

        [BREAKPOINT_MOBILE]: {top: "39%"},
    },

    eventChip: {
        position: "absolute",
        zIndex: 4,
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        opacity: 0,
        animationName: eventReveal,
        animationDuration: "12s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",

        "& svg": {
            width: "1rem",
            height: "1rem",
        },
    },

    eventApproved: {
        top: "26%",
        right: "3%",
        color: tokens.colorStatusSuccessForeground1,
        animationDelay: "0s",
    },

    eventAudit: {
        bottom: "25%",
        left: "2%",
        color: tokens.colorBrandForeground1,
        animationDelay: "5s",
    },
});
