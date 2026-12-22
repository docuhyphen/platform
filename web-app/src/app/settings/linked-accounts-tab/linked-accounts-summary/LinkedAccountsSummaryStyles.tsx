import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const useLinkedAccountsSummaryStyles = makeStyles({
    summaryPanel: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalL,
        ...shorthands.padding(tokens.spacingVerticalL, tokens.spacingHorizontalXL),
        ...shorthands.border(tokens.strokeWidthThin, "solid", tokens.colorNeutralStroke2),
        ...shorthands.borderRadius(tokens.borderRadiusLarge),
        backgroundColor: tokens.colorNeutralBackground2,
    },
    summaryCopy: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap(tokens.spacingHorizontalXS),
    },
    summaryDetail: {
        color: tokens.colorNeutralForeground3,
    },
    summaryNote: {
        color: tokens.colorNeutralForeground2,
        maxWidth: "240px",
    },
});
