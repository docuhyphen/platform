export const platformAdministrationTabIds = {
    organizations: "organizations",
    userSubscriptions: "user-subscriptions",
    trialRequests: "trial-requests",
    platformContent: "platform-content",
    appAdministrators: "app-administrators",
} as const;

export const platformAdministrationTabLabels: Record<string, string> = {
    [platformAdministrationTabIds.organizations]: "Organizations",
    [platformAdministrationTabIds.userSubscriptions]: "User subscriptions",
    [platformAdministrationTabIds.trialRequests]: "Trial requests",
    [platformAdministrationTabIds.platformContent]: "Platform content",
    [platformAdministrationTabIds.appAdministrators]: "App administrators",
};
