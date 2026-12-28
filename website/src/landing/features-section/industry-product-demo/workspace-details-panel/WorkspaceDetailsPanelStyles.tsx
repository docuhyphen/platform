import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_TABLET_UP} from "../../../shared.ts";

export const useWorkspaceDetailsPanelStyles = makeStyles({
    fields: {
        display: "flex",
        flexDirection: "column",
        margin: 0,
    },

    field: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXS,
        padding: `${tokens.spacingVerticalM} 0`,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,

        [BREAKPOINT_TABLET_UP]: {
            flexDirection: "row",
            paddingTop: tokens.spacingVerticalL,
            paddingBottom: tokens.spacingVerticalL,
        },
    },

    label: {
        color: tokens.colorNeutralForeground2,
        fontSize: tokens.fontSizeBase300,
        lineHeight: tokens.lineHeightBase300,

        [BREAKPOINT_TABLET_UP]: {
            width: "40%",
        },
    },

    value: {
        margin: 0,
        fontSize: "0.9375rem",
        lineHeight: tokens.lineHeightBase300,
        fontWeight: tokens.fontWeightSemibold,
    },
});
