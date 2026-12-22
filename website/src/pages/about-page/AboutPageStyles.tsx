import {makeStyles, tokens} from "@fluentui/react-components";
import {
    BREAKPOINT_MOBILE,
} from "../../landing/shared.ts";

export const useAboutPageStyles = makeStyles({
    hero: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.05fr) minmax(22rem, 0.95fr)",
        alignItems: "center",
        gap: tokens.spacingHorizontalXXXL,
        paddingTop: tokens.spacingVerticalXXXL,
        paddingBottom: tokens.spacingVerticalXXXL,

        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: tokens.spacingVerticalXXL,
            paddingTop: tokens.spacingVerticalXL,
            paddingBottom: tokens.spacingVerticalXL,
        },
    },

    heroCopy: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalL,
    },

    heroEyebrow: {
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
    },

    heroTitle: {
        maxWidth: "38rem",
        color: tokens.colorBrandForeground1,
        fontWeight: tokens.fontWeightSemibold,
    },

    heroText: {
        maxWidth: "36rem",
        color: tokens.colorNeutralForeground2,
        lineHeight: tokens.lineHeightBase500,
    },

    cta: {
        display: "flex",
        gap: tokens.spacingHorizontalL,
        flexWrap: "wrap",
        paddingBottom: tokens.spacingVerticalXXXL,
    },
});
