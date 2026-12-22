import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_MOBILE, CARD_RADIUS} from "../shared.ts";

export const useGuidedDemoPanelStyles = makeStyles({
    panel: {
        backgroundColor: tokens.colorNeutralBackground1,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: CARD_RADIUS,
        padding: tokens.spacingHorizontalXXL,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
        textAlign: "left",
        height: "100%",
        boxSizing: "border-box",
        justifyContent: "center",
    },

    actions: {
        display: "flex",
        gap: tokens.spacingHorizontalL,
        flexWrap: "wrap",
        marginTop: tokens.spacingVerticalM,

        [BREAKPOINT_MOBILE]: {
            gap: tokens.spacingHorizontalM,
        },
    },
});

