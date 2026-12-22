import {makeStyles, tokens} from "@fluentui/react-components";

export const useIndustryDocumentPreviewActionsStyles = makeStyles({
    previewHeaderActions: {
        display: "flex",
        flexDirection: "row-reverse",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalXS,
        maxWidth: "100%",
        minWidth: 0,
    },

    dividerFullHeight: {
        height: "100%",
    },
});
