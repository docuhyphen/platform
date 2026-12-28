import {makeStyles, tokens} from "@fluentui/react-components";

export const useSnippetStyles = makeStyles({
    panel: {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        boxSizing: "border-box",
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
        borderRadius: tokens.borderRadiusXLarge,
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow4,
        textAlign: "left",
    },

    header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalS,
        minWidth: 0,
        paddingBottom: tokens.spacingVerticalS,
    },

    title: {
        minWidth: 0,
        fontWeight: tokens.fontWeightSemibold,
    },

    status: {
        flexShrink: 0,
        padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalS}`,
        borderRadius: tokens.borderRadiusCircular,
        color: tokens.colorPaletteGreenForeground1,
        backgroundColor: tokens.colorPaletteGreenBackground1,
        fontSize: tokens.fontSizeBase200,
        fontWeight: tokens.fontWeightSemibold,
        whiteSpace: "nowrap",
    },

    statusWaiting: {
        color: tokens.colorPaletteMarigoldForeground2,
        backgroundColor: tokens.colorPaletteMarigoldBackground1,
    },

    row: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        minWidth: 0,
        minHeight: "2.25rem",
    },

    label: {
        flex: 1,
        minWidth: 0,
    },

    muted: {
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
    },

    done: {
        flexShrink: 0,
        color: tokens.colorPaletteGreenForeground1,
    },

    waiting: {
        flexShrink: 0,
        color: tokens.colorPaletteMarigoldForeground2,
    },

    chip: {
        flexShrink: 0,
        color: tokens.colorBrandForeground2,
        backgroundColor: tokens.colorBrandBackground2,
    },

    trailing: {
        marginLeft: "auto",
    },
});
