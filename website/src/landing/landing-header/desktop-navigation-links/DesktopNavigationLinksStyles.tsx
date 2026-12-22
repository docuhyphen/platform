import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_COMPACT_NAVIGATION} from "../../shared.ts";

export const useDesktopNavigationLinksStyles = makeStyles({
    desktopLinks: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXXL,

        [BREAKPOINT_COMPACT_NAVIGATION]: {
            display: "none",
        },
    },

    navLink: {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXXS,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXS}`,
        border: 0,
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorTransparentBackground,
        textDecorationLine: "none",
        fontSize: tokens.fontSizeBase300,
        cursor: "pointer",

        ":hover": {
            color: tokens.colorBrandForeground1,
        },
    },

    navMenuButton: {
        minWidth: "unset",
        fontWeight: tokens.fontWeightRegular,
        lineHeight: tokens.lineHeightBase300,
    },

    activeNavLink: {
        color: tokens.colorBrandForeground1,

        "::after": {
            content: '""',
            position: "absolute",
            left: tokens.spacingHorizontalXS,
            right: tokens.spacingHorizontalXS,
            bottom: 0,
            height: tokens.strokeWidthThick,
            borderRadius: tokens.borderRadiusCircular,
            backgroundColor: tokens.colorCompoundBrandStroke,
        },
    },

    activeSubMenuItem: {
        color: tokens.colorBrandForeground1,
    },
});
