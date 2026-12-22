import {makeStyles, tokens} from "@fluentui/react-components";
import {
    BREAKPOINT_MOBILE,
    SECTION_PADDING_DESKTOP,
    SECTION_PADDING_MOBILE,
    SUBHEADING_FONT_WEIGHT,
    WIDTH_CONTENT,
    WIDTH_SUBTITLE,
} from "../shared.ts";

export const useRisksSectionStyles = makeStyles({
    sectionWrapper: {
        padding: SECTION_PADDING_DESKTOP,
        boxSizing: "border-box",
        backgroundColor: tokens.colorNeutralBackground2,
        backgroundImage: "url('/backgrounds/leaky-file-network.svg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",

        [BREAKPOINT_MOBILE]: {
            padding: SECTION_PADDING_MOBILE,
        },
    },

    introWrapper: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXL,
        maxWidth: WIDTH_CONTENT,
        margin: "0 auto",
        marginBottom: tokens.spacingVerticalXXXL,
        alignItems: "flex-start",
    },

    intro: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalM,

        [BREAKPOINT_MOBILE]: {
            gap: tokens.spacingHorizontalM,
        },
    },

    cardsWrapper: {
        boxSizing: "border-box",
        background: tokens.colorTransparentBackground,
        marginTop: 0,
    },

    cardsContainer: {
        display: "grid",
        gap: tokens.spacingHorizontalXXL,
        gridTemplateColumns: "repeat(2, 1fr)",
        maxWidth: WIDTH_CONTENT,
        margin: "0 auto",

        [BREAKPOINT_MOBILE]: {
            gridTemplateColumns: "1fr",
            gap: tokens.spacingHorizontalL,
        },
    },

    sectionTitle: {
        color: tokens.colorBrandForeground1,
        fontWeight: tokens.fontWeightSemibold,
        fontSize: tokens.fontSizeHero800,
    },

    subheading: {
        maxWidth: WIDTH_SUBTITLE,
        color: tokens.colorNeutralForeground1,
        fontWeight: SUBHEADING_FONT_WEIGHT,
    },
});
