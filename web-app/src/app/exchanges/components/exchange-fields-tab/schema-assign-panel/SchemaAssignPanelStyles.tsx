import {makeStyles, tokens} from "@fluentui/react-components";
import {exchangeFieldsTabSharedStyles} from "../ExchangeFieldsTabSharedStyles.tsx";

export const useSchemaAssignPanelStyles = makeStyles({
    emptyState: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalM,
        alignItems: 'flex-start',
        padding: `${tokens.spacingVerticalM} 0`,
    },
    assignRow: {
        display: 'flex',
        gap: tokens.spacingHorizontalS,
        alignItems: 'flex-end',
        flexWrap: 'wrap',
    },
    grow: {
        flex: '1',
        minWidth: '220px',
    },
    subText: exchangeFieldsTabSharedStyles.subText,
    errorText: exchangeFieldsTabSharedStyles.errorText,
});
