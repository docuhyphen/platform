import {makeStyles, tokens} from "@fluentui/react-components";
import {
    AZURE_GRADIENT,
    BREAKPOINT_MOBILE,
    CARD_RADIUS,
    INDIGO_GRADIENT,
    NAVY_GRADIENT,
    SLATE_GRADIENT,
    TEAL_GRADIENT,
    WIDTH_CONTENT,
} from "../shared.ts";

export const useIndustryCarouselSectionStyles = makeStyles({
    section: {
        maxWidth: WIDTH_CONTENT,
        margin: "0 auto",
        width: "100%",
        display: "grid",
        gap: tokens.spacingHorizontalL,
    },

    viewport: {
        overflow: "hidden",
        borderRadius: "3.125rem 3.125rem 0 0",
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground2,

        [BREAKPOINT_MOBILE]: {
            borderRadius: "1.25rem 1.25rem 0 0",
        },
    },

    track: {
        display: "flex",
        transitionProperty: "transform",
        transitionDuration: tokens.durationSlow,
        transitionTimingFunction: "ease",
        willChange: "transform",
    },

    slide: {
        minWidth: "100%",
    },

    imagePlaceholder: {
        aspectRatio: "1300 / 700",
        width: "100%",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
        padding: `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXXXL} 0`,

        [BREAKPOINT_MOBILE]: {
            padding: `${tokens.spacingVerticalXL} ${tokens.spacingHorizontalXL} 0`,
        },
    },

    imageFrame: {
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: "0.875rem 0.875rem 0 0",
    },

    image: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
    },

    imageOverlay: {
        position: "absolute",
        left: tokens.spacingHorizontalL,
        bottom: tokens.spacingVerticalL,
        zIndex: 1,
    },

    titleCard: {
        maxWidth: "32rem",
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
        color: tokens.colorNeutralStroke2,
    },

    titleText: {
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,

        [BREAKPOINT_MOBILE]: {
            fontSize: tokens.fontSizeBase300,
            lineHeight: tokens.lineHeightBase300,
        },
    },

    controls: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: tokens.spacingHorizontalL,
    },

    indicators: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },

    indicator: {
        width: "0.625rem",
        height: "0.625rem",
        minWidth: "unset",
        minHeight: "unset",
        padding: 0,
        border: "none",
        backgroundColor: tokens.colorNeutralStroke2,
        transitionProperty: "background-color, transform",
        transitionDuration: tokens.durationNormal,
        transitionTimingFunction: "ease",

        ":hover": {
            backgroundColor: tokens.colorNeutralStroke1,
        },

        ":hover:active": {
            backgroundColor: tokens.colorNeutralStroke1,
        },
    },

    indicatorActive: {
        backgroundColor: tokens.colorBrandForeground1,
        transform: "scale(1.2)",

        ":hover": {
            backgroundColor: tokens.colorBrandForeground1,
        },

        ":hover:active": {
            backgroundColor: tokens.colorBrandForeground1,
        },
    },

    visualNavy: {
        background: NAVY_GRADIENT,
    },

    visualSlate: {
        background: SLATE_GRADIENT,
    },

    visualIndigo: {
        background: INDIGO_GRADIENT,
    },

    visualTeal: {
        background: TEAL_GRADIENT,
    },

    visualAzure: {
        background: AZURE_GRADIENT,
    },
});
