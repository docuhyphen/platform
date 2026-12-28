import {makeStyles, tokens} from "@fluentui/react-components";
import {
    BREAKPOINT_DESKTOP_UP,
    HEADER_HEIGHT_DESKTOP,
    HEADER_HEIGHT_MOBILE,
    MENU_PADDING_DESKTOP,
    MENU_PADDING_MOBILE,
    TOUCH_TARGET,
    WIDTH_CONTENT,
} from "../shared.ts";

export const useLandingHeaderStyles = makeStyles({
    wrapper: {
        position: "fixed",
        top: 0,
        right: 0,
        left: 0,
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        height: HEADER_HEIGHT_MOBILE,
        boxSizing: "border-box",
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground1,

        [BREAKPOINT_DESKTOP_UP]: {
            height: HEADER_HEIGHT_DESKTOP,
        },
    },

    nav: {
        display: "flex",
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
        width: "100%",
        minHeight: 0,
        boxSizing: "border-box",
        padding: MENU_PADDING_MOBILE,

        [BREAKPOINT_DESKTOP_UP]: {
            maxWidth: `calc(${WIDTH_CONTENT} + 2 * ${tokens.spacingHorizontalXXXL})`,
            margin: "0 auto",
            padding: MENU_PADDING_DESKTOP,
        },
    },

    leftGroup: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalM,
        minWidth: 0,

        [BREAKPOINT_DESKTOP_UP]: {
            gap: tokens.spacingHorizontalL,
        },
    },

    logo: {
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
        minWidth: TOUCH_TARGET,
        minHeight: TOUCH_TARGET,
    },

    separator: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "block",
            width: tokens.strokeWidthThin,
            height: "2rem",
            backgroundColor: tokens.colorNeutralStroke2,
        },
    },

    rightGroup: {
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
        gap: tokens.spacingHorizontalXL,
    },

    startFreeButton: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "inline-flex",
            minWidth: 0,
            height: "1.75rem",
            padding: `0 ${tokens.spacingHorizontalM}`,
            fontSize: tokens.fontSizeBase200,
        },
    },
});
