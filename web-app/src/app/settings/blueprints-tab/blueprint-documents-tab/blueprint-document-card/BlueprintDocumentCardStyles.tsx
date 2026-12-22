import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeInitiationSharedStyles} from "../../../../exchange-initiation/ExchangeInitiationSharedStyles.tsx";

export const useBlueprintDocumentCardStyles = makeStyles({
    linkedBadgeRow: {
        display: "flex",
        alignItems: "center",
        gap: tokens.spacingHorizontalS,
        marginTop: tokens.spacingVerticalSNudge,
    },
    shadingExchangeDocumentCard: exchangeInitiationSharedStyles.shadingExchangeDocumentCard,
    dialogTitle1: exchangeInitiationSharedStyles.dialogTitle1,
    sharingDetailsInput: exchangeInitiationSharedStyles.sharingDetailsInput,
    iconDeleteFilled: exchangeInitiationSharedStyles.iconDeleteFilled,
});
