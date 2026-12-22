import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeDocumentToolbarStyles = makeStyles({
    toolbar: {
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalS,
        width: "100%",
    },
    searchField: {
        flex: "1 1 280px",
        width: "100%",
        maxWidth: "360px",
        minWidth: "220px",
    },
    filterGroup: {
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: tokens.spacingHorizontalXS,
    },
    toolbarActions: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalXS,
        marginLeft: "auto",
        "@media (max-width: 900px)": {
            marginLeft: 0,
        },
    },
});
