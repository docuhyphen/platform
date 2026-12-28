import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, CARD_RADIUS} from "../../../../landing/shared.ts";

export const usePricingPlanCardStyles = makeStyles({
    card: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXL,
        minWidth: 0,
        boxSizing: "border-box",
        padding: tokens.spacingHorizontalXL,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: CARD_RADIUS,
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorNeutralBackground1,

        [BREAKPOINT_DESKTOP_UP]: {
            padding: tokens.spacingHorizontalXXXL,
        },
    },

    introduction: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXS,
    },

    name: {
        margin: 0,
        fontSize: tokens.fontSizeBase600,
        lineHeight: tokens.lineHeightBase600,
        fontWeight: tokens.fontWeightSemibold,
    },

    quiet: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,
    },

    priceRow: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "baseline",
        gap: tokens.spacingHorizontalXS,
    },

    highlightsTitle: {
        opacity: 0.9,
    },

    price: {
        opacity: 0.9,
        fontSize: tokens.fontSizeHero800,
        lineHeight: tokens.lineHeightHero800,
        fontWeight: tokens.fontWeightSemibold,
    },

    includes: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
    },

    highlights: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalS,
        margin: 0,
        padding: 0,
        listStyleType: "none",
    },

    highlight: {
        display: "flex",
        gap: tokens.spacingHorizontalS,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,
    },

    check: {
        flexShrink: 0,
        color: tokens.colorBrandForeground1,
    },
});
