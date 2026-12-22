import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../landing/shared.ts";

export const usePricingPageStyles = makeStyles({
    page: {
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: tokens.spacingVerticalXXXL,
        width: "100%",
    },

    comparison: {
        overflow: "hidden",
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: tokens.borderRadiusXLarge,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow16,
    },

    tableViewport: {
        width: "100%",
        overflowX: "auto",
    },

    table: {
        minWidth: "64rem",
        tableLayout: "fixed",

        "& th, & td": {
            padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalL}`,
            borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
            verticalAlign: "middle",
        },

        "& th:not(:first-child), & td:not(:first-child)": {
            borderLeft: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
            textAlign: "center",
        },

        "& tbody tr:nth-child(even)": {
            backgroundColor: tokens.colorNeutralBackground2,
        },

        "& tbody tr:last-child th, & tbody tr:last-child td": {
            borderBottom: 0,
        },

        [BREAKPOINT_MOBILE]: {
            minWidth: "46rem",
        },
    },

    featureHeader: {
        width: "25%",
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        letterSpacing: "0.06em",
        textTransform: "uppercase",

        [BREAKPOINT_MOBILE]: {
            width: "22%",
        },
    },

    featureHeaderContent: {
        textAlign: "center",
        width: "100%",
        gap: tokens.spacingVerticalL,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
    },

    featureAction: {
        width: "100%",
    },

    featureCell: {
        position: "sticky",
        left: 0,
        zIndex: 1,
        width: "25%",
        backgroundColor: tokens.colorNeutralBackground1,
        color: tokens.colorNeutralForeground1,
        fontWeight: tokens.fontWeightSemibold,
        textAlign: "left",

        [BREAKPOINT_MOBILE]: {
            width: "22%",
        },
    },
});
