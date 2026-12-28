import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, BREAKPOINT_WIDE_PHONE_UP, CARD_RADIUS} from "../../shared.ts";

export const useScatteredToolsStyles = makeStyles({
    well: {
        display: "grid",
        gridTemplateColumns: "auto minmax(0.75rem, 1fr) auto",
        alignItems: "center",
        boxSizing: "border-box",
        padding: `${tokens.spacingVerticalS} 0`,
        color: tokens.colorNeutralForeground1,
    },

    tools: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
    },

    tool: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        height: "2.5rem",
        boxSizing: "border-box",
        padding: `0 ${tokens.spacingHorizontalS}`,
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow4,
        whiteSpace: "nowrap",

        [BREAKPOINT_WIDE_PHONE_UP]: {
            gap: tokens.spacingHorizontalS,
            padding: `0 ${tokens.spacingHorizontalM}`,
        },
    },

    toolIcon: {
        flexShrink: 0,
        color: tokens.colorNeutralForeground3,
    },

    paths: {
        display: "block",
        alignSelf: "stretch",
        width: "100%",
        height: 0,
        minHeight: "100%",
    },

    exchange: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalS,
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalS}`,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorBrandBackground2,
        boxShadow: tokens.shadow8,

        [BREAKPOINT_WIDE_PHONE_UP]: {
            padding: tokens.spacingHorizontalL,
        },

        [BREAKPOINT_TABLET_UP]: {
            padding: `${tokens.spacingVerticalXXL} ${tokens.spacingHorizontalXXXL}`,
        },
    },

    code: {
        color: tokens.colorBrandForeground2,
        fontSize: tokens.fontSizeBase400,
        fontWeight: tokens.fontWeightSemibold,
    },

    part: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,

        [BREAKPOINT_WIDE_PHONE_UP]: {
            gap: tokens.spacingHorizontalS,
        },
    },

    partIcon: {
        flexShrink: 0,
        color: tokens.colorBrandForeground1,
    },
});
