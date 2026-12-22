import {makeStyles} from "@fluentui/react-components";
import {organizationGroupsTableSharedStyles} from "../OrganizationGroupsTableSharedStyles.tsx";

export const useOrganizationGroupsTableRowStyles = makeStyles({
    groupName: {
        display: "block",
        maxWidth: "320px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
    },
    statusCell: organizationGroupsTableSharedStyles.statusCell,
    actionsCell: organizationGroupsTableSharedStyles.actionsCell,
});
