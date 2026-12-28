import {makeStyles, tokens} from "@fluentui/react-components";
import {BREAKPOINT_DESKTOP_UP} from "../../../shared.ts";

export const useWorkspaceMobileBarStyles = makeStyles({
    bar: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalM,
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalM}`,
        borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        backgroundColor: tokens.colorNeutralBackground2,
    },

    narrowOnly: {
        [BREAKPOINT_DESKTOP_UP]: {
            display: "none",
        },
    },

    exchange: {
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minWidth: 0,
    },

    title: {
        display: "block",
        fontSize: "0.9375rem",
        fontWeight: tokens.fontWeightSemibold,
    },

    meta: {
        color: tokens.colorNeutralForeground2,
        fontVariantNumeric: "tabular-nums",
    },
});
