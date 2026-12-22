import {makeStyles, shorthands, tokens} from '@fluentui/react-components';

export const usePendingApprovalsTabStyles = makeStyles({
    list: {
        display: 'flex',
        flexDirection: 'column',
        ...shorthands.gap(tokens.spacingHorizontalS),
        maxHeight: '400px',
        overflowY: 'auto',
    },
    emptyState: {
        display: 'flex',
        justifyContent: 'center',
        ...shorthands.padding(tokens.spacingHorizontalL),
    },
});
