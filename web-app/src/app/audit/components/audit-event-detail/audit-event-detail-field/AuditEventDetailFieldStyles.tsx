import {makeStyles, tokens} from "@fluentui/react-components";
import {auditEventDetailSharedStyles} from "../AuditEventDetailSharedStyles.tsx";

export const useAuditEventDetailFieldStyles = makeStyles({
    field: {
        display: "flex",
        flexDirection: "column",
        gap: tokens.spacingVerticalXXS,
        minWidth: 0,
    },
    fieldLabel: auditEventDetailSharedStyles.fieldLabel,
    fieldValue: auditEventDetailSharedStyles.fieldValue,
});
