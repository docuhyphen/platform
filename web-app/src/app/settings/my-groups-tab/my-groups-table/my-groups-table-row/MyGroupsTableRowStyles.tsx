import {makeStyles} from "@fluentui/react-components";
import {myGroupsTableSharedStyles} from "../MyGroupsTableSharedStyles.tsx";

export const useMyGroupsTableRowStyles = makeStyles({
    statusCell: myGroupsTableSharedStyles.statusCell,
    actionsCell: myGroupsTableSharedStyles.actionsCell,
});
