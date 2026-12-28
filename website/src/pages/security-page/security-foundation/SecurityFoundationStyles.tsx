import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../landing/shared.ts";
import {pageSectionStyles} from "../../../shared/pageSectionStyles.ts";

export const useSecurityFoundationStyles = makeStyles({
    wrapper: pageSectionStyles.wrapper,

    container: pageSectionStyles.container,

    heading: pageSectionStyles.heading,

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalL}`,
        margin: 0,
        padding: 0,
        listStyleType: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        },
    },

    item: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: tokens.spacingVerticalXS,
        minWidth: 0,
    },

    tile: {
        display: "grid",
        placeItems: "center",
        width: "3.5rem",
        height: "3.5rem",
        marginBottom: tokens.spacingVerticalS,
        borderRadius: tokens.borderRadiusXLarge,
        color: tokens.colorBrandForeground1,
        backgroundColor: tokens.colorBrandBackground2,
    },

    title: {
        margin: 0,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
        fontWeight: tokens.fontWeightSemibold,
        textAlign: "center",
    },

    text: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,
        textAlign: "center",
        textWrap: "balance",
    },
});
