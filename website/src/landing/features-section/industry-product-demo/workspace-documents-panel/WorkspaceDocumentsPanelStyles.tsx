import {makeStyles, tokens} from "@fluentui/react-components";

export const useWorkspaceDocumentsPanelStyles = makeStyles({
    documents: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalL,
        height: "100%",
    },
});
