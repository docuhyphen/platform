import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, CARD_RADIUS, CARD_WASH, TOUCH_TARGET} from "../../shared.ts";

export const useAssistantAnnouncementStyles = makeStyles({
    surface: {
        width: `calc(100% - 2 * ${tokens.spacingHorizontalL})`,
        maxWidth: "34rem",
        borderRadius: CARD_RADIUS,
    },

    title: {
        fontSize: tokens.fontSizeBase600,
        lineHeight: tokens.lineHeightBase600,
        textWrap: "balance",
    },

    availability: {
        display: "block",
        marginBottom: tokens.spacingVerticalXS,
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },

    closeButton: {
        minWidth: TOUCH_TARGET,
        minHeight: TOUCH_TARGET,
    },

    content: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXL,
    },

    text: {
        margin: 0,
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
    },

    preview: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
        padding: tokens.spacingHorizontalL,
        borderRadius: tokens.borderRadiusXLarge,
        backgroundImage: CARD_WASH,
    },

    chat: {
        display: "none",

        [BREAKPOINT_TABLET_UP]: {
            display: "block",
        },
    },

    confirmButton: {
        alignSelf: "flex-end",
        minWidth: "7rem",
        minHeight: TOUCH_TARGET,
    },
});
