import {makeStyles, tokens} from "@fluentui/react-components";
import {organizationGroupsTableSharedStyles} from "./OrganizationGroupsTableSharedStyles.tsx";

export const useOrganizationGroupsTableStyles = makeStyles({
    table: {
        width: "100%",
        minWidth: "600px"
    },
    tableHeader: {
        position: "sticky",
        top: 0,
        zIndex: 1,
        backgroundColor: tokens.colorNeutralBackground1
    },
    statusCell: organizationGroupsTableSharedStyles.statusCell,
    actionsCell: organizationGroupsTableSharedStyles.actionsCell
});
