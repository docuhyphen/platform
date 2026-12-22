import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE} from "../../../shared.ts";

export const useExchangeWorkspaceCardStyles = makeStyles({
    exchangeCard: {
        position: "absolute",
        zIndex: 3,
        top: "50%",
        left: "50%",
        width: "19rem",
        padding: tokens.spacingVerticalL,
        transform: "translate(-50%, -50%)",
        border: `${tokens.strokeWidthThin} solid ${tokens.colorBrandStroke2}`,
        borderRadius: tokens.borderRadiusXLarge,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow28,
        boxSizing: "border-box",

        "::before": {
            content: "\"\"",
            position: "absolute",
            zIndex: -1,
            inset: `calc(-1 * ${tokens.spacingHorizontalXL})`,
            borderRadius: tokens.borderRadiusXLarge,
            backgroundColor: tokens.colorBrandBackground2,
            opacity: 0.45,
            filter: "blur(1.25rem)",
        },

        [BREAKPOINT_MOBILE]: {
            width: "14rem",
            padding: tokens.spacingVerticalS,
        },
    },

    cardHeader: {
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
    },

    exchangeIcon: {
        display: "grid",
        placeItems: "center",
        width: "2.5rem",
        height: "2.5rem",
        borderRadius: tokens.borderRadiusMedium,
        color: tokens.colorBrandForeground1,
        backgroundColor: tokens.colorBrandBackground2,
    },

    cardEyebrow: {
        display: "block",
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase100,
        textTransform: "uppercase",
        letterSpacing: "0.06em",
    },

    cardTitle: {
        display: "block",
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase400,
    },

    activeBadge: {
        padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalS}`,
        borderRadius: tokens.borderRadiusCircular,
        color: tokens.colorStatusSuccessForeground1,
        backgroundColor: tokens.colorStatusSuccessBackground1,
        fontSize: tokens.fontSizeBase100,
        fontWeight: tokens.fontWeightSemibold,
    },

    summary: {
        display: "flex",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalXS,
        paddingTop: tokens.spacingVerticalM,
        paddingBottom: tokens.spacingVerticalM,
        color: tokens.colorNeutralForeground3,
    },

    activityList: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXS,
    },

    activityRow: {
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        minHeight: "2.5rem",
        paddingLeft: tokens.spacingHorizontalS,
        paddingRight: tokens.spacingHorizontalS,
        borderRadius: tokens.borderRadiusMedium,
        backgroundColor: tokens.colorNeutralBackground2,
        color: tokens.colorNeutralForeground2,

        "& svg": {
            width: "1rem",
            height: "1rem",
        },

        [BREAKPOINT_MOBILE]: {
            minHeight: "2.25rem",
            paddingLeft: tokens.spacingHorizontalXS,
            paddingRight: tokens.spacingHorizontalXS,
        },
    },

    activeActivityRow: {
        backgroundColor: tokens.colorBrandBackground2,
        color: tokens.colorBrandForeground1,
    },

    activityLabel: {fontSize: tokens.fontSizeBase200},
    activityValue: {fontSize: tokens.fontSizeBase100, color: tokens.colorNeutralForeground3},
    completeIcon: {color: tokens.colorStatusSuccessForeground1},

    liveStatus: {
        padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalXS}`,
        borderRadius: tokens.borderRadiusCircular,
        backgroundColor: tokens.colorNeutralBackground1,
        fontSize: tokens.fontSizeBase100,
        fontWeight: tokens.fontWeightSemibold,
    },
});
