import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useIndustryDocumentCardsStyles = makeStyles({
    cards: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: tokens.spacingVerticalM,
    },

    cardsWide: {
        [BREAKPOINT_DESKTOP_UP]: {
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        },
    },

    card: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXS,
        minWidth: 0,
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalM}`,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
    },

    selectedCard: {
        borderTopColor: tokens.colorBrandStroke1,
        borderRightColor: tokens.colorBrandStroke1,
        borderBottomColor: tokens.colorBrandStroke1,
        borderLeftColor: tokens.colorBrandStroke1,
    },

    status: {
        display: "inline-flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        transitionProperty: "color",
        transitionDuration: tokens.durationSlow,
    },

    uploaded: {
        color: tokens.colorPaletteGreenForeground1,
    },

    skeleton: {
        justifyContent: "center",
        gap: tokens.spacingVerticalS,
        minHeight: "3.25rem",
        borderTopStyle: "dashed",
        borderRightStyle: "dashed",
        borderBottomStyle: "dashed",
        borderLeftStyle: "dashed",
    },

    wideOnly: {
        display: "none",
    },

    wideOnlyShown: {
        [BREAKPOINT_DESKTOP_UP]: {
            display: "flex",
        },
    },

    skeletonBar: {
        width: "72%",
        height: "0.625rem",
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground4,
    },

    skeletonBarShort: {
        width: "44%",
    },
});
