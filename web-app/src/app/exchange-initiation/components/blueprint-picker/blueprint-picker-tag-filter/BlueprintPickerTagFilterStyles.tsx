import {makeStyles, tokens} from "@fluentui/react-components";

export const useBlueprintPickerTagFilterStyles = makeStyles({
    blueprintPickerFilterPopover: {
        padding: tokens.spacingHorizontalS,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalSNudge,
        minWidth: "180px",
        maxWidth: "260px",
    },
    blueprintPickerFilterPopoverList: {
        minHeight: "80px",
        maxHeight: "200px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
    },
    blueprintPickerFilterEmptyText: {
        padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
        color: tokens.colorNeutralForeground3,
    },
});
