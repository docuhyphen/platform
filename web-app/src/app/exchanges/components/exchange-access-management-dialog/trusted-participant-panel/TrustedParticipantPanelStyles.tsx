import {makeStyles, tokens} from '@fluentui/react-components';

export const useTrustedParticipantPanelStyles = makeStyles({
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalM,
    },
    role: {
        maxWidth: '20rem',
    },
    hint: {
        color: tokens.colorNeutralForeground3,
    },
});
