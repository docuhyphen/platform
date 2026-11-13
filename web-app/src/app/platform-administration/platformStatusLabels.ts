const SUBSCRIPTION_STATUS_LABELS: Record<string, string> = {
    TRIALING: "Trialing",
    ACTIVE: "Active",
    PAST_DUE: "Past due",
    SUSPENDED: "Suspended",
    CANCELED: "Cancelled",
};

const TRIAL_REQUEST_STATUS_LABELS: Record<string, string> = {
    PENDING: "Pending",
    APPROVED: "Approved",
    REJECTED: "Rejected",
};

export const subscriptionStatusLabel = (status: string): string => SUBSCRIPTION_STATUS_LABELS[status] ?? status;

export const trialRequestStatusLabel = (status: string): string => TRIAL_REQUEST_STATUS_LABELS[status] ?? status;
