import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkflowStepRowStyles = makeStyles({
    row: {
        display: "flex",
        alignItems: "flex-start",
        gap: tokens.spacingHorizontalM,
        padding: `${tokens.spacingVerticalS} 0`,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    icon: {
        flexShrink: 0,
        color: tokens.colorNeutralForeground3,
    },

    finished: {
        color: tokens.colorPaletteGreenForeground1,
    },

    rejected: {
        color: tokens.colorPaletteRedForeground1,
    },

    copy: {
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minWidth: 0,
    },

    detail: {
        color: tokens.colorNeutralForeground2,
    },

    status: {
        alignSelf: "flex-start",
        fontWeight: tokens.fontWeightSemibold,
        transitionProperty: "color",
        transitionDuration: tokens.durationSlow,
    },
});
