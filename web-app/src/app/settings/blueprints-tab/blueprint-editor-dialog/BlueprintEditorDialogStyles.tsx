import {makeStyles, tokens} from "@fluentui/react-components";

export const useBlueprintEditorDialogStyles = makeStyles({
    dialogSurface: {
        maxWidth: "600px",
        width: "100%",
    },
    errorSpan: {
        color: tokens.colorPaletteRedForeground1,
        fontSize: tokens.fontSizeBase200,
        marginTop: tokens.spacingVerticalS,
        display: "block",
    },
});
