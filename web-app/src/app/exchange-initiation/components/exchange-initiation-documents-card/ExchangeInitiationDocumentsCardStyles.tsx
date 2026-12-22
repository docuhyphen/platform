import {makeStyles} from "@fluentui/react-components";
import {exchangeInitiationSharedStyles} from "../../ExchangeInitiationSharedStyles.tsx";

export const useExchangeInitiationDocumentsCardStyles = makeStyles({
    shadingExchangeDocumentCard: exchangeInitiationSharedStyles.shadingExchangeDocumentCard,
    dialogTitle1: exchangeInitiationSharedStyles.dialogTitle1,
    sharingDetailsInput: exchangeInitiationSharedStyles.sharingDetailsInput,
    iconDeleteFilled: exchangeInitiationSharedStyles.iconDeleteFilled,
    exchangeDocumentsRestriction: exchangeInitiationSharedStyles.exchangeDocumentsRestriction,
    exchangeDocumentsRestrictionField: exchangeInitiationSharedStyles.exchangeDocumentsRestrictionField,
});
