import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeFieldsTabSharedStyles} from "../ExchangeFieldsTabSharedStyles.tsx";

export const useFieldValuesFormStyles = makeStyles({
    fieldForm: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minHeight: 0,
    },
    scrollableFieldSections: exchangeFieldsTabSharedStyles.scrollableFieldSections,
    sectionBlock: exchangeFieldsTabSharedStyles.sectionBlock,
    fieldLane: exchangeFieldsTabSharedStyles.fieldLane,
    errorText: exchangeFieldsTabSharedStyles.errorText,
    buttonRow: {
        display: 'flex',
        gap: tokens.spacingHorizontalS,
        justifyContent: 'flex-end',
        flexWrap: 'wrap',
        flexShrink: 0,
        paddingTop: tokens.spacingVerticalM,
    },
});
