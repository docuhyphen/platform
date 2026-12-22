import {makeStyles, shorthands, tokens} from '@fluentui/react-components';

export const useLinkedAccountsTabStyles = makeStyles({
    container: {
        display: 'flex',
        flexDirection: 'column',
        ...shorthands.gap(tokens.spacingHorizontalL),
        maxWidth: '760px',
    },

    headerBlock: {
        display: "flex",
        flexDirection: "column",
        ...shorthands.gap(tokens.spacingHorizontalS),
    },

    introText: {
        color: tokens.colorNeutralForeground3,
        maxWidth: "640px",
    },

});
