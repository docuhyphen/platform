import {makeStyles} from "@fluentui/react-components";

export const useGroupMemberRowStyles = makeStyles({
    memberNameCell: {
        maxWidth: "180px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
    },
    memberEmailCell: {
        maxWidth: "220px",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
    },
    roleTableCell: {
        width: "120px",
    },
    roleDropdown: {
        minWidth: "90px",
        maxWidth: "110px",
    },
    actionsTableCell: {
        width: "56px",
    },
});
