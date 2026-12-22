import {makeStyles, tokens} from "@fluentui/react-components";

export const useExchangeAcceptanceActionButtonsStyles = makeStyles({
    actions: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        flexWrap: "wrap",
        marginTop: tokens.spacingVerticalL
    },
    tertiaryActions: {
        display: "flex",
        justifyContent: "flex-start",
        gap: tokens.spacingHorizontalS,
        flexWrap: "wrap",
    },
    primaryActions: {
        display: "flex",
        justifyContent: "flex-end",
        gap: tokens.spacingHorizontalS,
        flexWrap: "wrap",
        marginLeft: "auto",
    },
});
