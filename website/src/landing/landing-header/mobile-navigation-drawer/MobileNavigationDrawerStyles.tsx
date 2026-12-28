import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, TOUCH_TARGET} from "../../shared.ts";

export const useMobileNavigationDrawerStyles = makeStyles({
    trigger: {
        minWidth: TOUCH_TARGET,
        minHeight: TOUCH_TARGET,

        [BREAKPOINT_DESKTOP_UP]: {
            display: "none",
        },
    },

    drawer: {
        width: "min(24rem, 100vw)",
    },

    header: {
        alignItems: "flex-end",
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
    },

    closeButton: {
        minWidth: TOUCH_TARGET,
        minHeight: TOUCH_TARGET,
    },

    links: {
        display: "flex",
        flexDirection: "column",
    },

    link: {
        display: "flex",
        alignItems: "center",
        minHeight: "3.25rem",
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase500,
        textDecorationLine: "none",

        "&[aria-current=page]": {
            color: tokens.colorBrandForeground1,
            fontWeight: tokens.fontWeightSemibold,
        },
    },

    footer: {
        flexDirection: "column",
        alignItems: "stretch",
        gap: tokens.spacingVerticalM,
        paddingTop: tokens.spacingVerticalL,
        paddingBottom: `calc(${tokens.spacingVerticalXL} + env(safe-area-inset-bottom))`,
    },

    action: {
        minHeight: TOUCH_TARGET,
        width: "100%",
    },
});
