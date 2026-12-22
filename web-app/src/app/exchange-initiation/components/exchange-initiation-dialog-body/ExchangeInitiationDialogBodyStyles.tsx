import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeInitiationDialogBodyStyles = makeStyles({
    dialogTitle: {
        display: "flex",
        gap: tokens.spacingHorizontalL,
        flexDirection: "column",
    },
    dialogContent: {
        paddingTop: "0"
    },
});
