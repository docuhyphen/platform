import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, TOUCH_TARGET} from "../../shared.ts";

export const useDesktopNavigationLinksStyles = makeStyles({
    links: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "flex",
            alignItems: "center",
            gap: tokens.spacingHorizontalXXL,
        },
    },

    link: {
        display: "inline-flex",
        alignItems: "center",
        minHeight: TOUCH_TARGET,
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase300,
        textDecorationLine: "none",

        ":hover": {
            color: tokens.colorBrandForeground1,
        },

        "&[aria-current=page]": {
            color: tokens.colorBrandForeground1,
            fontWeight: tokens.fontWeightSemibold,
        },

        ":focus-visible": {
            outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
            outlineOffset: tokens.strokeWidthThick,
            borderRadius: tokens.borderRadiusSmall,
        },
    },
});
