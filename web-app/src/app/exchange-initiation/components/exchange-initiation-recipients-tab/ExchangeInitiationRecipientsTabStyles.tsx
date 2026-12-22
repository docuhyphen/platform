import {tokens, makeStyles} from "@fluentui/react-components";

export const useExchangeInitiationRecipientsTabStyles = makeStyles({

    recipientsTabContent: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingHorizontalL,
    },
    myOrgSelectedList: {
        listStyleType: "none",
        marginBottom: tokens.spacingVerticalXS,
        marginTop: "0",
        paddingLeft: "0",
        display: "flex",
        gap: tokens.spacingHorizontalXS,
        flexWrap: "wrap",
    },
    shareCountBadge: {
        marginLeft: tokens.spacingHorizontalS,
    },
});
