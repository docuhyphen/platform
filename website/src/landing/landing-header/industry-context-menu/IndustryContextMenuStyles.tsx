import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, TOUCH_TARGET} from "../../shared.ts";

const TRIGGER_HEIGHT = "1.75rem";

export const useIndustryContextMenuStyles = makeStyles({
    trigger: {
        position: "relative",
        gap: tokens.spacingHorizontalXXS,
        minWidth: 0,
        height: TRIGGER_HEIGHT,
        minHeight: 0,
        padding: `0 ${tokens.spacingHorizontalS} 0 ${tokens.spacingHorizontalMNudge}`,
        fontWeight: tokens.fontWeightRegular,
        overflow: "visible",
        whiteSpace: "nowrap",

        "::after": {
            content: '""',
            position: "absolute",
            top: `calc((${TRIGGER_HEIGHT} - ${TOUCH_TARGET}) / 2 - ${tokens.strokeWidthThin})`,
            right: 0,
            bottom: `calc((${TRIGGER_HEIGHT} - ${TOUCH_TARGET}) / 2 - ${tokens.strokeWidthThin})`,
            left: 0,
        },

        [BREAKPOINT_DESKTOP_UP]: {
            fontSize: tokens.fontSizeBase200,
        },
    },

    popover: {
        maxWidth: `calc(100vw - 2 * ${tokens.spacingHorizontalL})`,
        minWidth: "17rem",
    },

    item: {
        alignItems: "center",
        minHeight: TOUCH_TARGET,
        maxWidth: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            minHeight: "2.25rem",
        },
    },

    pagesGroup: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "block",
        },
    },

    groupHeader: {
        fontSize: tokens.fontSizeBase300,
    },
});
