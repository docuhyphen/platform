import {makeStyles, shorthands, tokens} from '@fluentui/react-components';

export const useTrustedParticipantActionsStyles = makeStyles({
    actions: {
        display: 'flex',
        justifyContent: 'flex-end',
        flexWrap: 'wrap',
        ...shorthands.gap(tokens.spacingHorizontalS),
    },
});
