import {makeStyles} from "@fluentui/react-components";
import {exchangeInitiationSharedStyles} from "../../../../exchange-initiation/ExchangeInitiationSharedStyles.tsx";

export const useDocumentLibraryRestrictionFieldsStyles = makeStyles({
    exchangeDocumentsRestriction: exchangeInitiationSharedStyles.exchangeDocumentsRestriction,
    exchangeDocumentsRestrictionField: exchangeInitiationSharedStyles.exchangeDocumentsRestrictionField,
    exchangeDocumentsDropdown: exchangeInitiationSharedStyles.exchangeDocumentsDropdown,
});
