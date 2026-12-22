import {makeStyles, tokens} from '@fluentui/react-components';

export const useManageGroupDialogStyles = makeStyles({
    dialogContentColumnLarge: {
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.spacingHorizontalL,
    },
    manageSurface: {
        minWidth: '480px',
    },
});
