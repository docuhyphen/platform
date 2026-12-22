import {makeStyles, tokens} from "@fluentui/react-components";
import {
    BREAKPOINT_MOBILE,
    BUTTON_MIN_WIDTH,
    MENU_PADDING_DESKTOP,
    MENU_PADDING_MOBILE,
    WIDTH_CONTENT,
} from "../shared.ts";

export const useLandingHeaderStyles = makeStyles({
    wrapper: {
        width: "100%",
        padding: MENU_PADDING_DESKTOP,
        boxSizing: "border-box",
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackgroundAlpha,
        backdropFilter: "blur(1rem)",
        zIndex: 1000,

        [BREAKPOINT_MOBILE]: {
            padding: MENU_PADDING_MOBILE,
        },
    },

    fixedWrapper: {
        position: "fixed",
        top: 0,
        right: 0,
        left: 0,
        boxShadow: tokens.shadow4,
    },

    nav: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        width: WIDTH_CONTENT,
        maxWidth: "100%",
        margin: "0 auto",
        justifyContent: "space-between",
        paddingTop: tokens.spacingVerticalL,
        paddingBottom: tokens.spacingVerticalL,
        gap: tokens.spacingHorizontalL,
    },

    leftGroup: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXXL,
        flex: 1,
        minWidth: 0,
    },

    logo: {
        display: "inline-flex",
        flexShrink: 0,
    },

    rightActions: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalM,
        flexShrink: 0,
    },

    signInButton: {
        minWidth: BUTTON_MIN_WIDTH,

        [BREAKPOINT_MOBILE]: {
            minWidth: "auto",
            paddingLeft: tokens.spacingHorizontalM,
            paddingRight: tokens.spacingHorizontalM,
        },
    },

    tryFreeButton: {
        minWidth: BUTTON_MIN_WIDTH,

        [BREAKPOINT_MOBILE]: {
            display: "none",
        },
    },
});
