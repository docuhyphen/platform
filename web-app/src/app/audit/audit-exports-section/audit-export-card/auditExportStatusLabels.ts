const AUDIT_EXPORT_STATUS_LABELS: Record<string, string> = {
    REQUESTED: "Requested",
    APPROVAL_PENDING: "Awaiting approval",
    BUILDING: "Building",
    READY: "Ready",
    EXPIRED: "Expired",
    FAILED: "Failed",
    REVOKED: "Revoked",
};

export const auditExportStatusLabel = (status: string): string => AUDIT_EXPORT_STATUS_LABELS[status] ?? status;
