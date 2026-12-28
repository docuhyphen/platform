import {makeStyles, tokens} from "@fluentui/react-components";
import {CARD_RADIUS} from "../../shared.ts";

export const useProcessCardStyles = makeStyles({
    item: {
        display: "flex",
        minWidth: 0,
    },

    card: {
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minWidth: 0,
        gap: tokens.spacingVerticalXS,
        padding: tokens.spacingHorizontalXL,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: CARD_RADIUS,
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow4,
        font: "inherit",
        textAlign: "left",
        cursor: "pointer",
        transitionProperty: "box-shadow",
        transitionDuration: tokens.durationNormal,

        ":hover": {
            boxShadow: tokens.shadow16,
        },

        ":focus-visible": {
            outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
        },
    },

    active: {
        outline: `${tokens.strokeWidthThick} solid ${tokens.colorBrandStroke1}`,
    },

    header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
    },

    title: {
        opacity: 0.9,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
        fontWeight: tokens.fontWeightSemibold,
    },

    playIcon: {
        flexShrink: 0,
        color: tokens.colorBrandForeground1,
    },

    summary: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,
    },
});
