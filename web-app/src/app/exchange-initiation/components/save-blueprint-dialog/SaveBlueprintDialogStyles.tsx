import {makeStyles, tokens} from "@fluentui/react-components";

export const useSaveBlueprintDialogStyles = makeStyles({
    saveBlueprintContainer: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalL,
    },
    saveBlueprintErrorText: {
        color: tokens.colorPaletteRedForeground1,
        fontSize: tokens.fontSizeBase200,
    },
    saveBlueprintActions: {
        display: "flex",
        gap: tokens.spacingHorizontalS,
        justifyContent: "flex-end",
        paddingTop: tokens.spacingVerticalXS,
    },
});
