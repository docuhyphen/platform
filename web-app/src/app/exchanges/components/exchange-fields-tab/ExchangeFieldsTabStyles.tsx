import {makeStyles, tokens} from '@fluentui/react-components';
import {exchangeFieldsTabSharedStyles} from "./ExchangeFieldsTabSharedStyles.tsx";

export const useExchangeFieldsTabStyles = makeStyles({
    container: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalXL,
        height: '100%',
        minHeight: 0,
        boxSizing: 'border-box',
        overflow: 'hidden',
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalXS} ${tokens.spacingVerticalXL}`,
    },
    headerRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: tokens.spacingHorizontalL,
        flexWrap: 'wrap',
    },
    sectionEyebrow: {
        color: tokens.colorNeutralForeground3,
        fontSize: tokens.fontSizeBase200,
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
    },
    headerDescription: {
        color: tokens.colorNeutralForeground2,
        maxWidth: '720px',
        lineHeight: tokens.lineHeightBase300,
    },
    subText: exchangeFieldsTabSharedStyles.subText,
    errorText: exchangeFieldsTabSharedStyles.errorText,
    sectionHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: tokens.spacingHorizontalM,
        flexWrap: 'wrap',
    },
    sectionTitle: {
        fontSize: tokens.fontSizeBase300,
        fontWeight: tokens.fontWeightSemibold,
        color: tokens.colorNeutralForeground1,
    },
    label: {
        fontWeight: tokens.fontWeightSemibold,
    },
    editorField: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalM,
    },
});
