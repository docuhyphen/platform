import {makeStyles, tokens} from "@fluentui/react-components";

export const useFieldValueDisplayStyles = makeStyles({
    fieldValuePlaceholder: {
        color: tokens.colorNeutralForeground3,
        fontStyle: 'italic',
    },
    valueBadgeRow: {
        display: 'flex',
        gap: tokens.spacingHorizontalS,
        flexWrap: 'wrap',
    },
    fieldValueText: {
        fontSize: tokens.fontSizeBase400,
        lineHeight: tokens.lineHeightBase400,
        color: tokens.colorNeutralForeground1,
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
    },
});
