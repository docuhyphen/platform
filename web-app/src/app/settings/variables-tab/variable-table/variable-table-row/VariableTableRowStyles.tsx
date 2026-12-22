import {makeStyles, tokens} from "@fluentui/react-components";

export const useVariableTableRowStyles = makeStyles({
    tr: {
        borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
        ':hover': {backgroundColor: tokens.colorNeutralBackground2},
    },
    td: {
        padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,
        verticalAlign: 'middle',
    },
    tokenCell: {
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacingHorizontalS,
    },
    codeKey: {
        fontFamily: 'monospace',
        fontWeight: tokens.fontWeightSemibold,
    },
});
