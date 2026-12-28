import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkspaceInformationRequestsPanelStyles = makeStyles({
    list: {
        display: "flex",
        flexDirection: "column",
        margin: 0,
        padding: 0,
        listStyleType: "none",
    },

    item: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalM,
        padding: `${tokens.spacingVerticalL} 0`,
        borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
    },

    icon: {
        flexShrink: 0,
        color: tokens.colorPaletteGreenForeground1,
    },

    copy: {
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minWidth: 0,
    },

    respondent: {
        color: tokens.colorNeutralForeground2,
    },

    badge: {
        flexShrink: 0,
        fontSize: tokens.fontSizeBase300,
    },
});
