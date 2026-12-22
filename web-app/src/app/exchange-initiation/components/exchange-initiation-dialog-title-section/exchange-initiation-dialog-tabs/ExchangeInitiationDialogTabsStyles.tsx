import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeInitiationDialogTabsStyles = makeStyles({
    exchangeInitiationTabsViewport: {
        width: "100%",
        minWidth: 0,
        overflowX: "auto",
        overflowY: "hidden",
        paddingBottom: tokens.spacingVerticalXS,
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": {
            display: "none",
        },
    },
    exchangeInitiationTabsList: {
        display: "flex",
        justifyContent: "flex-start",
        minWidth: "max-content",
    },
    mobileSelectedTabTitle: {
        display: "block",
        marginTop: tokens.spacingVerticalXS,
    },
});
