import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeDocumentsListStyles = makeStyles({
    container: {
        width: "100%",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalS,
    },
});
