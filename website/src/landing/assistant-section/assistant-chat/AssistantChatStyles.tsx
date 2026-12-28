import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP, CARD_RADIUS} from "../../shared.ts";

export const useAssistantChatStyles = makeStyles({
    window: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXL,
        minWidth: 0,
        boxSizing: "border-box",
        padding: tokens.spacingHorizontalL,
        borderRadius: CARD_RADIUS,
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow8,
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,

        [BREAKPOINT_TABLET_UP]: {
            padding: tokens.spacingHorizontalXXL,
        },
    },

    question: {
        alignSelf: "flex-end",
        maxWidth: "85%",
        boxSizing: "border-box",
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground3,
        fontSize: "inherit",
        lineHeight: "inherit",
    },

    answer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: tokens.spacingVerticalM,
    },

    source: {
        display: "inline-flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        color: tokens.colorBrandForeground1,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },

    reply: {
        fontSize: "inherit",
        lineHeight: "inherit",
    },

    item: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        maxWidth: "100%",
        boxSizing: "border-box",
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: tokens.borderRadiusXLarge,
    },

    itemIcon: {
        flexShrink: 0,
        color: tokens.colorPaletteMarigoldForeground2,
    },

    itemLabel: {
        fontWeight: tokens.fontWeightSemibold,
    },

    composer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalM,
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalS} ${tokens.spacingVerticalS} ${tokens.spacingHorizontalL}`,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: tokens.borderRadiusCircular,
    },

    send: {
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        width: "2rem",
        height: "2rem",
        borderRadius: tokens.borderRadiusCircular,
        color: tokens.colorNeutralForegroundOnBrand,
        backgroundColor: tokens.colorBrandBackground,
    },
});
