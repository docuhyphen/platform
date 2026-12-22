import {makeStyles, tokens} from "@fluentui/react-components";

export const useBlueprintPickerResultsStyles = makeStyles({
    blueprintPickerSpinnerWrapper: {
        display: "flex",
        justifyContent: "center",
        padding: tokens.spacingHorizontalXXL,
    },
    blueprintPickerErrorText: {
        color: tokens.colorPaletteRedForeground1,
    },
    blueprintPickerEmptyText: {
        color: tokens.colorNeutralForeground3,
    },
    blueprintList: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalS,
        overflowY: "auto",
    },
    blueprintPickerPaginationRow: {
        display: "flex",
        justifyContent: "center",
        paddingTop: tokens.spacingVerticalXS,
    },
});
