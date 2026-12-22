import {makeStyles, tokens} from "@fluentui/react-components";

export const useTruncatedDocumentTitleStyles = makeStyles({
    cardTitle: {
        display: "block",
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        lineHeight: tokens.lineHeightBase300,
        flexShrink: 0,
    },
});
