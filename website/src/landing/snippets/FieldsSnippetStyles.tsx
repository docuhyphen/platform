import {makeStyles, tokens} from "@fluentui/react-components";

export const useFieldsSnippetStyles = makeStyles({
    fields: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: tokens.spacingHorizontalS,
    },

    leadField: {
        gridColumnStart: 1,
        gridColumnEnd: 3,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXS,
        minWidth: 0,
    },

    label: {
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
    },

    value: {
        padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
    },

    quietField: {
        display: "flex",
        alignItems: "center",
        height: "2rem",
        boxSizing: "border-box",
        padding: `0 ${tokens.spacingHorizontalS}`,
        border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke2}`,
        borderRadius: tokens.borderRadiusMedium,
    },
});
