import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkspacePanelHeadingStyles = makeStyles({
    heading: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: tokens.spacingHorizontalM,
        paddingBottom: tokens.spacingVerticalM,
    },

    summary: {
        color: tokens.colorNeutralForeground2,
        whiteSpace: "nowrap",
    },
});
