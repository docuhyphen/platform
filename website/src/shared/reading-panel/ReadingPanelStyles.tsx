import {makeStyles, tokens} from "@fluentui/react-components";
import {TOUCH_TARGET} from "../../landing/shared.ts";

export const useReadingPanelStyles = makeStyles({
    bottomSheet: {
        height: "auto",
        maxHeight: "85dvh",
        borderTopLeftRadius: tokens.borderRadiusXLarge,
        borderTopRightRadius: tokens.borderRadiusXLarge,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    sidePanel: {
        width: "31rem",
        maxWidth: "100vw",
        borderLeft: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    header: {
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalL} ${tokens.spacingVerticalS} ${tokens.spacingHorizontalXXL}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    topBar: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
    },

    position: {
        color: tokens.colorNeutralForeground2,
        fontVariantNumeric: "tabular-nums",
    },

    closeButton: {
        minWidth: TOUCH_TARGET,
        minHeight: TOUCH_TARGET,
    },

    body: {
        paddingTop: tokens.spacingVerticalXXL,
        paddingBottom: tokens.spacingVerticalXXL,
    },

    heading: {
        display: "block",
        margin: 0,
        color: tokens.colorNeutralForeground1,
    },

    paragraph: {
        margin: `${tokens.spacingVerticalL} 0 0`,
        color: tokens.colorNeutralForeground1,
        fontSize: "1.125rem",
        lineHeight: 1.65,
    },

    takeaway: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXS,
        marginTop: tokens.spacingVerticalXXL,
        padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalL}`,
        borderRadius: tokens.borderRadiusLarge,
        backgroundColor: tokens.colorBrandBackground2,
    },

    takeawayLabel: {
        color: tokens.colorBrandForeground2,
        fontWeight: tokens.fontWeightSemibold,
    },

    takeawayText: {
        color: tokens.colorNeutralForeground1,
        fontSize: "1.125rem",
        lineHeight: 1.65,
    },

    footer: {
        paddingTop: tokens.spacingVerticalM,
        paddingBottom: `calc(${tokens.spacingVerticalM} + env(safe-area-inset-bottom))`,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },
});
