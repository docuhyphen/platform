import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeFieldsTabSharedStyles} from "../ExchangeFieldsTabSharedStyles.tsx";

export const useFieldValuesReadOnlyStyles = makeStyles({
    fieldList: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalXL,
    },
    scrollableFieldSections: exchangeFieldsTabSharedStyles.scrollableFieldSections,
    sectionBlock: exchangeFieldsTabSharedStyles.sectionBlock,
    fieldLane: exchangeFieldsTabSharedStyles.fieldLane,
});
