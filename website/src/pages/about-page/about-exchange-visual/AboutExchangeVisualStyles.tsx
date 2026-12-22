import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../../landing/shared.ts";

export const useAboutExchangeVisualStyles = makeStyles({
    visual: {
        position: "relative",
        minHeight: "22rem",
        display: "grid",
        placeItems: "center",
        borderRadius: tokens.borderRadiusXLarge,
        backgroundImage: `radial-gradient(circle, ${tokens.colorBrandBackground2} 0%, ${tokens.colorNeutralBackground1} 70%)`,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        overflow: "hidden",

        "::before": {
            content: "\"\"",
            position: "absolute",
            width: "70%",
            height: "70%",
            border: `${tokens.strokeWidthThin} solid ${tokens.colorBrandStroke2}`,
            borderRadius: tokens.borderRadiusCircular,
            opacity: 0.45,
        },

        [BREAKPOINT_MOBILE]: {
            minHeight: "20rem",
        },
    },

    visualCore: {
        position: "relative",
        zIndex: 2,
        width: "10rem",
        height: "10rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: tokens.spacingVerticalM,
        padding: tokens.spacingHorizontalL,
        boxSizing: "border-box",
        textAlign: "center",
        borderRadius: tokens.borderRadiusCircular,
        color: tokens.colorNeutralForegroundOnBrand,
        backgroundColor: tokens.colorBrandBackground,
        boxShadow: tokens.shadow16,

        "& svg": {
            width: "2rem",
            height: "2rem",
        },
    },

    visualPill: {
        position: "absolute",
        zIndex: 3,
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,
        borderRadius: tokens.borderRadiusCircular,
        color: tokens.colorNeutralForeground2,
        backgroundColor: tokens.colorNeutralBackground1,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        boxShadow: tokens.shadow4,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,

        "& svg": {
            color: tokens.colorBrandForeground1,
        },
    },

    pillPeople: {top: "12%", left: "7%"},

    pillDocuments: {top: "12%", right: "7%"},

    pillWorkflows: {bottom: "12%", left: "7%"},

    pillAudit: {bottom: "12%", right: "7%"},
});
