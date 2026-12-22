import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkflowTimelineItemStyles = makeStyles({
    stepHeaderContent: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        width: "100%",
        minWidth: 0,
        flexWrap: "wrap",
    },
    stepHeaderTitle: {
        flex: "unset",
        minWidth: 0,
        overflowWrap: "anywhere",
    },
    stepHeaderMeta: {
        display: "flex",
        alignItems: "center",
        flex: "1 1 16rem",
        minWidth: 0,
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalS,
        rowGap: tokens.spacingVerticalXXS,
        color: tokens.colorNeutralForeground3,
        marginLeft: "auto",
        justifyContent: "flex-end",
        "@media (max-width: 1200px)": {
            marginLeft: 0,
            width: "100%",
            justifyContent: "flex-start",
        },
    },
    stepHeaderMetaText: {
        minWidth: 0,
        overflowWrap: "anywhere",
    },
});
