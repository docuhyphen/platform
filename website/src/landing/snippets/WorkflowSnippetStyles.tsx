import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkflowSnippetStyles = makeStyles({
    flow: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        color: tokens.colorNeutralForeground1,
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
    },

    decision: {
        display: "inline-flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalL}`,
        borderRadius: tokens.borderRadiusXLarge,
        color: tokens.colorNeutralForegroundOnBrand,
        backgroundColor: tokens.colorBrandBackground,
        whiteSpace: "nowrap",
    },

    paths: {
        display: "block",
        width: "100%",
        height: "3rem",
    },

    outcomes: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: tokens.spacingHorizontalS,
        width: "100%",
    },

    outcome: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: tokens.spacingHorizontalXS,
        padding: `${tokens.spacingVerticalMNudge} ${tokens.spacingHorizontalXS}`,
        borderRadius: tokens.borderRadiusXLarge,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow4,
    },

    accept: {
        color: tokens.colorPaletteGreenForeground1,
    },

    return: {
        color: tokens.colorPaletteMarigoldForeground2,
    },

    reject: {
        color: tokens.colorPaletteRedForeground1,
    },
});
