import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useIndustryExchangeListStyles = makeStyles({
    sidebar: {
        display: "none",

        [BREAKPOINT_DESKTOP_UP]: {
            display: "flex",
            flexDirection: "column",
            flexShrink: 0,
            width: "18rem",
            overflow: "hidden",
            borderRight: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        },
    },

    exchange: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXS,
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderLeft: `${tokens.strokeWidthThickest} solid ${tokens.colorTransparentStroke}`,
    },

    selectedExchange: {
        borderLeftColor: tokens.colorBrandStroke1,
        backgroundColor: tokens.colorBrandBackground2,
    },

    meta: {
        display: "flex",
        justifyContent: "space-between",
        color: tokens.colorNeutralForeground2,
        fontVariantNumeric: "tabular-nums",
    },

    summary: {
        color: tokens.colorNeutralForeground2,
    },

    skeleton: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalS,
        padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalL}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke3}`,
    },

    skeletonBar: {
        width: "76%",
        height: "0.625rem",
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground4,
    },

    skeletonBarShort: {
        width: "48%",
    },
});
