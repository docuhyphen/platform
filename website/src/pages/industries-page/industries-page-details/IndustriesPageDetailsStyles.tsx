import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP, CARD_RADIUS} from "../../../landing/shared.ts";

export const useIndustriesPageDetailsStyles = makeStyles({
    grid2: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: tokens.spacingHorizontalXXL,
        marginTop: tokens.spacingVerticalXXL,

        [BREAKPOINT_DESKTOP_UP]: {
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        },
    },

    panel: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
        padding: tokens.spacingHorizontalXL,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: CARD_RADIUS,
        backgroundColor: tokens.colorNeutralBackground1,
    },

    panelTitle: {
        color: tokens.colorBrandForeground1,
        fontWeight: tokens.fontWeightSemibold,
    },

    useCase: {
        paddingTop: tokens.spacingVerticalM,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    bulletList: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalS,
        margin: 0,
        padding: 0,
        listStyle: "none",
    },

    bullet: {
        display: "flex",
        alignItems: "flex-start",
        gap: tokens.spacingHorizontalS,
    },

    bulletIcon: {
        flexShrink: 0,
        color: tokens.colorBrandForeground1,
    },
});
