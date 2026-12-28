import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, TOUCH_TARGET} from "../../../landing/shared.ts";

export const useIndustriesPageHeroStyles = makeStyles({
    hero: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXXL,
        minWidth: 0,

        [BREAKPOINT_DESKTOP_UP]: {
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            alignItems: "center",
            gap: `calc(${tokens.spacingHorizontalXXXL} * 2)`,
        },
    },

    heroText: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
        minWidth: 0,
    },

    name: {
        color: tokens.colorBrandForeground1,
        fontSize: "0.9375rem",
        fontWeight: tokens.fontWeightSemibold,
    },

    heroTitle: {
        margin: 0,
        fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
        lineHeight: 1.15,
        fontWeight: tokens.fontWeightSemibold,
        letterSpacing: "-0.02em",
        textWrap: "balance",
    },

    heroBlurb: {
        maxWidth: "36rem",
        margin: 0,
        color: tokens.colorNeutralForeground2,
        fontSize: "1.0625rem",
        lineHeight: 1.6,
    },

    heroActions: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,

        [BREAKPOINT_TABLET_UP]: {
            flexDirection: "row",
        },
    },

    action: {
        minHeight: TOUCH_TARGET,
    },

    heroDemo: {
        minWidth: 0,
    },
});
