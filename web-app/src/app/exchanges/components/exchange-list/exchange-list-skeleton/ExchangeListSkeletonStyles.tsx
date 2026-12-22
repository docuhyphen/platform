import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeListSharedStyles} from "../ExchangeListSharedStyles.tsx";

export const useExchangeListSkeletonStyles = makeStyles({
    skeletonRecipientEmail: {
        width: "150px",
    },

    skeletonExchangeName: {
        flex: 1,
        marginRight: tokens.spacingHorizontalMNudge,
    },

    skeletonCreatedDate: {
        width: "50px",
        marginRight: tokens.spacingHorizontalMNudge,
    },

    skeletonExchangeDescription: {
        flex: "1",
        marginRight: tokens.spacingHorizontalMNudge,
    },
    listCard: exchangeListSharedStyles.listCard,
    listCardItem: exchangeListSharedStyles.listCardItem,
    listCardItemDetails: exchangeListSharedStyles.listCardItemDetails,
    listCardItemRow: exchangeListSharedStyles.listCardItemRow,
    exchangesListSelectedItem: exchangeListSharedStyles.exchangesListSelectedItem,
});
