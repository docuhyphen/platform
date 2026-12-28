import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, BREAKPOINT_TABLET_UP, CARD_RADIUS, CARD_WASH, LAVENDER_CARD_WASH, SKY_CARD_WASH} from "../../landing/shared.ts";
import {pageSectionStyles} from "../pageSectionStyles.ts";

export const useFeatureShowcaseStyles = makeStyles({
    wrapper: {
        ...pageSectionStyles.wrapper,
        backgroundColor: tokens.colorNeutralBackground2,
    },

    container: pageSectionStyles.container,

    heading: pageSectionStyles.heading,

    grid: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: tokens.spacingVerticalXL,
        width: "100%",
        maxWidth: "30rem",
        margin: "0 auto",
        padding: 0,
        listStyleType: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: tokens.spacingHorizontalXXL,
            maxWidth: "none",
        },
    },

    rows: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXL,
        width: "100%",
        maxWidth: "60rem",
        margin: "0 auto",
        padding: 0,
        listStyleType: "none",
    },

    card: {
        minWidth: 0,
        boxSizing: "border-box",
        padding: tokens.spacingHorizontalXXL,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground1,
        backgroundImage: CARD_WASH,

        ":nth-child(3n + 2)": {
            backgroundImage: LAVENDER_CARD_WASH,
        },

        ":nth-child(3n)": {
            backgroundImage: SKY_CARD_WASH,
        },
    },

    feature: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXL,
    },

    row: {
        display: "flex",
        flexDirection: "column-reverse",
        gap: tokens.spacingVerticalXL,

        [BREAKPOINT_TABLET_UP]: {
            flexDirection: "row-reverse",
            alignItems: "center",
            gap: `calc(${tokens.spacingHorizontalXXXL} * 1.5)`,
            padding: tokens.spacingHorizontalXXXL,
        },
    },

    media: {
        display: "flex",
        alignItems: "center",
        minHeight: "11rem",
    },

    rowMedia: {
        flex: 1,
        minWidth: 0,
        minHeight: 0,
    },

    copy: {
        display: "flex",
        flex: 1,
        flexDirection: "column",
        gap: tokens.spacingVerticalXS,
        minWidth: 0,
    },

    label: {
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },

    title: {
        margin: 0,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
        fontWeight: tokens.fontWeightSemibold,
    },

    text: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
    },
});
