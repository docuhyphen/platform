import {makeStyles, tokens} from "@fluentui/react-components";

export const useBlueprintPickerStyles = makeStyles({
    blueprintPickerContainer: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalM,
        minHeight: "300px",
    },
    blueprintPickerStickyHeader: {
        position: "sticky",
        top: 0,
        zIndex: 1,
        background: tokens.colorNeutralBackground1,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalS,
        paddingBottom: tokens.spacingVerticalS,
    },
    blueprintPickerControls: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalS,
    },
    blueprintPickerSearchRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        width: "100%",
    },
    blueprintPickerSearchField: {
        flex: 1,
    },
});
