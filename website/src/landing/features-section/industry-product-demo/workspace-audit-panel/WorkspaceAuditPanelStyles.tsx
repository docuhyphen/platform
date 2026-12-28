import {makeStyles, tokens} from "@fluentui/react-components";
import {REDUCED_MOTION} from "../../../shared.ts";

export const useWorkspaceAuditPanelStyles = makeStyles({
    entries: {
        display: "flex",
        flexDirection: "column",
        margin: 0,
        padding: 0,
        listStyleType: "none",
    },

    entry: {
        display: "flex",
        gap: tokens.spacingHorizontalL,
        padding: `${tokens.spacingVerticalM} 0`,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        animationName: {
            from: {opacity: 0, transform: "translateY(-0.75rem)"},
            to: {opacity: 1, transform: "translateY(0)"},
        },
        animationDuration: tokens.durationUltraSlow,
        animationTimingFunction: tokens.curveDecelerateMid,
        animationFillMode: "both",

        ":nth-child(3)": {animationDelay: "150ms"},
        ":nth-child(2)": {animationDelay: "450ms"},
        ":nth-child(1)": {animationDelay: "750ms"},

        [REDUCED_MOTION]: {
            animationName: "none",
        },
    },

    time: {
        color: tokens.colorNeutralForeground2,
        fontVariantNumeric: "tabular-nums",
    },

    copy: {
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
    },

    detail: {
        color: tokens.colorNeutralForeground2,
    },
});
