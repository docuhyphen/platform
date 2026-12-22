import {makeStyles} from '@fluentui/react-components';
import {myGroupsTableSharedStyles} from "./MyGroupsTableSharedStyles.tsx";

export const useMyGroupsTableStyles = makeStyles({
    table: {
        width: '100%',
        overflowX: 'auto',
        minWidth: 0,
    },
    statusCell: myGroupsTableSharedStyles.statusCell,
    actionsCell: myGroupsTableSharedStyles.actionsCell,
});
