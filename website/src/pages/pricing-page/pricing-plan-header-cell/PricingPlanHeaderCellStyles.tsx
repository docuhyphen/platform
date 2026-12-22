import {makeStyles, tokens} from "@fluentui/react-components";

export const usePricingPlanHeaderCellStyles = makeStyles({
    planHeader: {
        verticalAlign: "top",
        backgroundImage: `linear-gradient(180deg, ${tokens.colorBrandBackground2} 0%, ${tokens.colorNeutralBackground1} 100%)`,
    },

    planHeading: {
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: tokens.spacingVerticalM,
        minHeight: "17rem",
    },

    planNameRow: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: tokens.spacingHorizontalS,
    },

    planName: {
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeBase600,
        lineHeight: tokens.lineHeightBase600,
        fontWeight: tokens.fontWeightSemibold,
    },

    planDescription: {
        minHeight: "3.9rem",
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase400,
    },

    priceRow: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "baseline",
        justifyContent: "center",
        gap: tokens.spacingHorizontalXS,
    },

    price: {
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeHero800,
        lineHeight: tokens.lineHeightHero800,
        fontWeight: tokens.fontWeightSemibold,
    },

    cadence: {
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
    },

    billingDetail: {
        minHeight: "2.5rem",
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase200,
        lineHeight: tokens.lineHeightBase300,
    },
});
