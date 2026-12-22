import {makeStyles, tokens} from "@fluentui/react-components";

export const useDocumentLibraryPickerStyles = makeStyles({
    docPickerContainer: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
        minHeight: "300px",
    },
    docPickerHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
    docPickerSpinnerWrapper: {
        display: "flex",
        justifyContent: "center",
        padding: tokens.spacingHorizontalXXL,
    },
    docPickerErrorText: {
        color: tokens.colorPaletteRedForeground1,
    },
    docPickerEmptyText: {
        color: tokens.colorNeutralForeground3,
    },
    docPickerList: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalS,
        overflowY: "auto",
    },
});
