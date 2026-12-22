import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_COMPACT_NAVIGATION} from "../../shared.ts";

export const useMobileNavigationMenuStyles = makeStyles({
    mobileMenuButton: {
        display: "none",

        [BREAKPOINT_COMPACT_NAVIGATION]: {
            display: "inline-flex",
        },
    },

    mainMobileMenu: {
        display: "flex",
        gap: tokens.spacingVerticalXXS,
    },

    mainMobileMenuItem: {
        backgroundColor: tokens.colorNeutralBackground2,
    },

    activeMenuItem: {
        position: "relative",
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

    mainMobileSubMenuItem: {
        paddingLeft: tokens.spacingHorizontalXL,
    },
});
