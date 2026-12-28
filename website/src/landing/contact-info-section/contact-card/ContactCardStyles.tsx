import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../shared.ts";

export const useContactCardStyles = makeStyles({
    card: {
        display: "flex",
        alignItems: "flex-start",
        gap: tokens.spacingHorizontalL,
        padding: `${tokens.spacingVerticalL} 0`,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    icon: {
        display: "inline-flex",
        flexShrink: 0,
        color: tokens.colorBrandForeground1,
    },

    content: {
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minWidth: 0,
    },

    title: {
        margin: 0,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
        fontWeight: tokens.fontWeightSemibold,
    },

    description: {
        color: tokens.colorNeutralForeground2,
        fontSize: "0.9375rem",
        lineHeight: tokens.lineHeightBase400,
    },

    link: {
        display: "inline-flex",
        alignItems: "center",
        alignSelf: "flex-start",
        minHeight: TOUCH_TARGET,
        color: tokens.colorBrandForeground1,
        fontSize: "0.9375rem",
        fontWeight: tokens.fontWeightSemibold,
        textDecorationLine: "none",

        ":hover": {
            textDecorationLine: "underline",
        },
    },
});
