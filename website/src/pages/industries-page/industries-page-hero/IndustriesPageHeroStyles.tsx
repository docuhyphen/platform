import {makeStyles, tokens} from "@fluentui/react-components";
import {
    AZURE_GRADIENT,
    BREAKPOINT_MOBILE,
    CARD_RADIUS,
    INDIGO_GRADIENT,
    NAVY_GRADIENT,
    SLATE_GRADIENT,
    TEAL_GRADIENT,
} from "../../../landing/shared.ts";

export const useIndustriesPageHeroStyles = makeStyles({
    hero: {
        display: "grid",
        gridTemplateColumns: "minmax(18rem, 0.72fr) minmax(0, 1fr)",
        alignItems: "center",
        gap: tokens.spacingHorizontalXXL,
        padding: tokens.spacingHorizontalXXXL,
        overflow: "hidden",
        borderRadius: CARD_RADIUS,
        color: tokens.colorNeutralForegroundInverted,

        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "1fr",
            padding: tokens.spacingHorizontalXXL,
        },
    },

    heroSlate: {
        backgroundImage: SLATE_GRADIENT,
    },

    heroNavy: {
        backgroundImage: NAVY_GRADIENT,
    },

    heroTeal: {
        backgroundImage: TEAL_GRADIENT,
    },

    heroIndigo: {
        backgroundImage: INDIGO_GRADIENT,
    },

    heroAzure: {
        backgroundImage: AZURE_GRADIENT,
    },

    heroText: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
    },

    heroEyebrow: {
        color: tokens.colorNeutralForegroundInverted,
        opacity: 0.85,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
    },

    heroTitle: {
        color: tokens.colorNeutralForegroundInverted,
    },

    heroBlurb: {
        color: tokens.colorNeutralForegroundInverted,
        opacity: 0.9,
    },

    heroActions: {
        display: "flex",
        gap: tokens.spacingHorizontalM,
        marginTop: tokens.spacingVerticalM,
        flexWrap: "wrap",
    },

    heroDemo: {
        minWidth: 0,
    },
});
