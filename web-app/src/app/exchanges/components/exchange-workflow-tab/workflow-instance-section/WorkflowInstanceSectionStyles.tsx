import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkflowInstanceSectionStyles = makeStyles({
    instanceSection: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
    },
    instanceSectionSplit: {
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        gap: tokens.spacingHorizontalL,
        "@media (max-width: 900px)": {
            flexDirection: "column",
        },
    },
    splitDetailColumn: {
        flex: "0 0 60%",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalM,
        "@media (max-width: 900px)": {
            flex: "1 1 auto",
            width: "100%",
        },
    },
    splitDiagramColumn: {
        flex: "1",
        minWidth: 0,
        "@media (max-width: 900px)": {
            flex: "1 1 auto",
            width: "100%",
        },
    },
});
