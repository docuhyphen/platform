import {makeStyles, tokens} from "@fluentui/react-components";
import {CARD_RADIUS, CARD_WASH, LAVENDER_CARD_WASH, SKY_CARD_WASH} from "../../../shared.ts";

export const useCapabilityCardStyles = makeStyles({
    card: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        overflow: "hidden",
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground1,
        backgroundImage: CARD_WASH,
        transitionProperty: "box-shadow",
        transitionDuration: tokens.durationNormal,

        ":hover": {
            boxShadow: tokens.shadow8,
        },

        ":nth-child(4n + 2)": {
            backgroundImage: LAVENDER_CARD_WASH,
        },

        ":nth-child(3)": {
            backgroundImage: SKY_CARD_WASH,
        },

        ":nth-child(4)": {
            backgroundImage: SKY_CARD_WASH,
        },
    },

    media: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexGrow: 1,
        minHeight: "12rem",
        boxSizing: "border-box",
        padding: `${tokens.spacingVerticalXXL} ${tokens.spacingHorizontalXXL} ${tokens.spacingVerticalM}`,
    },

    copy: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalXXL} ${tokens.spacingVerticalXXL}`,
    },

    title: {
        margin: 0,
        fontSize: tokens.fontSizeBase500,
        lineHeight: tokens.lineHeightBase500,
        fontWeight: tokens.fontWeightSemibold,
    },

    trigger: {
        padding: 0,
        border: 0,
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorTransparentBackground,
        font: "inherit",
        textAlign: "left",
        cursor: "pointer",

        "::after": {
            content: '""',
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            borderRadius: CARD_RADIUS,
        },

        ":focus-visible": {
            outlineStyle: "none",
        },

        ":focus-visible::after": {
            outline: `${tokens.strokeWidthThick} solid ${tokens.colorStrokeFocus2}`,
        },
    },

    cue: {
        alignSelf: "center",
        color: tokens.colorBrandForeground1,
    },

    summary: {
        gridColumnStart: 1,
        gridColumnEnd: 3,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
    },
});
