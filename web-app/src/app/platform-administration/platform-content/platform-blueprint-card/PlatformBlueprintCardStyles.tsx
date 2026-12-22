import {makeStyles, shorthands, tokens} from "@fluentui/react-components";

export const usePlatformBlueprintCardStyles = makeStyles({
    blueprintCard: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        minWidth: 0,
        ...shorthands.border(tokens.strokeWidthThin, "solid", tokens.colorNeutralStroke1),
        ...shorthands.borderRadius(tokens.borderRadiusXLarge),
        ...shorthands.padding(tokens.spacingVerticalM, tokens.spacingHorizontalL),
        ...shorthands.gap(tokens.spacingHorizontalS),
    },
    blueprintCardContent: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minWidth: 0,
        ...shorthands.gap(tokens.spacingHorizontalXS),
    },
    summaryText: {
        color: tokens.colorNeutralForeground2,
    },
    badgeRow: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        ...shorthands.gap(tokens.spacingHorizontalSNudge),
    },
});
