import {GriffelStyle, shorthands, tokens} from "@fluentui/react-components";

export const platformContentSharedStyles = {
    tabPanel: {
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        minHeight: 0,
    },
    actionToolbar: {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        flexWrap: "wrap",
        flexShrink: 0,
        paddingBottom: tokens.spacingVerticalS,
        ...shorthands.gap(tokens.spacingHorizontalM),
    },
    scrollableContent: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        overflowX: "hidden",
        overscrollBehavior: "contain",
        boxSizing: "border-box",
        paddingInline: tokens.spacingHorizontalS,
        ...shorthands.gap(tokens.spacingVerticalM),
    },
    loading: {
        display: "flex",
        justifyContent: "center",
        ...shorthands.padding(tokens.spacingVerticalXL),
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))",
        ...shorthands.gap(tokens.spacingHorizontalM),
    },
    card: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minWidth: 0,
        ...shorthands.border(tokens.strokeWidthThin, "solid", tokens.colorNeutralStroke2),
        ...shorthands.borderRadius(tokens.borderRadiusMedium),
        ...shorthands.padding(tokens.spacingVerticalM, tokens.spacingHorizontalM),
        ...shorthands.gap(tokens.spacingVerticalM),
    },
    cardBody: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap(tokens.spacingVerticalXS),
    },
    badges: {
        display: "flex",
        flexWrap: "wrap",
        ...shorthands.gap(tokens.spacingHorizontalXS),
    },
    actions: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "flex-end",
        ...shorthands.gap(tokens.spacingHorizontalXS),
    },
} satisfies Record<string, GriffelStyle>;
