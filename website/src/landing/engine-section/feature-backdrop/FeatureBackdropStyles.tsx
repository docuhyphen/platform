import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, CARD_RADIUS} from "../../shared.ts";

const CENTER_CLEARANCE = "17rem";

export const useFeatureBackdropStyles = makeStyles({
    backdrop: {
        position: "relative",
        height: "12rem",
        overflow: "hidden",
        pointerEvents: "none",
        userSelect: "none",
        marginBottom: tokens.spacingVerticalXXL,
        maskImage: "linear-gradient(180deg, black 55%, transparent 100%)",

        [BREAKPOINT_TABLET_UP]: {
            height: "15rem",
        },

        [BREAKPOINT_DESKTOP_UP]: {
            position: "absolute",
            top: 0,
            right: 0,
            left: 0,
            height: "29rem",
            marginBottom: 0,
            maskImage: "none",
        },
    },

    cluster: {
        position: "absolute",
        top: 0,
        width: "40rem",
        height: "29rem",
        transform: "scale(0.72)",

        [BREAKPOINT_TABLET_UP]: {
            transform: "scale(0.9)",
        },

        [BREAKPOINT_DESKTOP_UP]: {
            transform: "none",
        },
    },

    start: {
        right: "50%",
        transformOrigin: "top right",

        [BREAKPOINT_DESKTOP_UP]: {
            right: `calc(50% + ${CENTER_CLEARANCE})`,
        },
    },

    end: {
        left: "50%",
        transformOrigin: "top left",

        [BREAKPOINT_DESKTOP_UP]: {
            left: `calc(50% + ${CENTER_CLEARANCE})`,
        },
    },

    fragment: {
        position: "absolute",
        boxSizing: "border-box",
    },

    panel: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
        padding: tokens.spacingHorizontalXXL,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
    },

    document: {
        top: "7rem",
        right: "6.5rem",
        width: "13rem",
        height: "15rem",
    },

    request: {
        top: "4rem",
        right: "1.5rem",
        padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalL} ${tokens.spacingVerticalM}`,
        width: "14rem",
        borderRadius: tokens.borderRadiusXLarge,
        color: tokens.colorBrandForeground2,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow16,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
    },

    requestAvatar: {
        position: "absolute",
        top: "-1rem",
        left: tokens.spacingHorizontalL,
    },

    record: {
        top: "8rem",
        left: "4rem",
        width: "17rem",
    },

    recordRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalM,
    },

    recordIcon: {
        flexShrink: 0,
        color: tokens.colorBrandForeground1,
    },

    decision: {
        top: "4.5rem",
        left: "1.5rem",
        display: "grid",
        placeItems: "center",
        width: "5rem",
        height: "5rem",
        borderRadius: CARD_RADIUS,
        color: tokens.colorNeutralForegroundOnBrand,
        backgroundColor: tokens.colorBrandBackground,
        boxShadow: tokens.shadow16,
    },

    decisionIcon: {
        width: "2.25rem",
        height: "2.25rem",
    },
});
