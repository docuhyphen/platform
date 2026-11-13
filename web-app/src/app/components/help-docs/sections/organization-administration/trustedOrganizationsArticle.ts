import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const trustedOrganizationsArticle: HelpArticleDefinition = {
    id: "trusted-organizations-administration",
    title: "Trusted Organizations",
    summary: "Set up trust with partner organizations, control what each side allows, and suspend or end the relationship.",
    keywords: ["trust", "partner", "partner organization", "relationship", "policy", "suspend", "external sharing", "discoverable", "trust request"],
    audiences: ["organization-admin"],
    plans: ["Business"],
    related: ["starting-an-exchange", "role-permission-matrix", "audit-workspace-overview", "people-and-groups"],
    blocks: [
        {
            kind: "paragraph",
            text: "A Trusted Organization relationship lets two organizations agree to collaborate. Once both accept, members of either organization can send Exchanges to each other's verified members or published groups. Each organization controls its own policy and can suspend or end trust at any time.",
        },
        {kind: "heading", text: "Who can manage it"},
        {
            kind: "paragraph",
            text: "Organization Owners and Admins manage Trusted Organizations for the organization they have selected. See [Roles and permissions](role-permission-matrix).",
        },
        {kind: "heading", text: "Let other organizations find you"},
        {
            kind: "steps",
            items: [
                "Open **Settings** > **Organization** > **Administration** and stay on **Details**.",
                "In **Organization Preferences**, turn on **Allow verified organizations to find us for trust requests**.",
            ],
        },
        {
            kind: "paragraph",
            text: "This is off by default. Only active, verified organizations that turn it on can be found.",
        },
        {
            kind: "paragraph",
            text: "The preference **Require a trusted organization for sharing with other organizations** is on by default. While it is on, members can share an Exchange with another organization only through an active trust relationship.",
        },
        {kind: "heading", text: "Send and decide requests"},
        {
            kind: "steps",
            items: [
                "Open **Settings** > **Organization** > **Administration** > **Trusted Organizations**.",
                "Select **New request** and search for the organization by name or exact registration number.",
                "Select it, add an **Optional message**, and send the request.",
                "The other organization's administrators select **Accept** or **Reject**. You can select **Withdraw** while the request is pending.",
            ],
        },
        {
            kind: "paragraph",
            text: "Use the status filter to show relationships that are Pending, Active, Rejected, Withdrawn, Expired, or Ended.",
        },
        {kind: "heading", text: "Policy settings"},
        {
            kind: "paragraph",
            text: "Each relationship has one policy per organization, and you can edit only your own. A new policy allows nothing until you turn on what you support.",
        },
        {
            kind: "table",
            columns: ["Setting", "What it controls"],
            rows: [
                ["Allow Exchanges to partner", "Whether your members can send Exchanges to the partner."],
                ["Allow Exchanges from partner", "Whether the partner's members can send Exchanges to yours."],
                ["Allow exact-email member resolution", "Whether the partner can confirm that a known email address belongs to one of your members."],
                ["Allow published group discovery", "Whether the partner can choose your published groups as recipients."],
                ["Share resolved member display names", "Whether a confirmed member's name is shown to the partner."],
            ],
        },
        {
            kind: "paragraph",
            text: "To send an Exchange to a trusted member or group, see [Starting an Exchange](starting-an-exchange).",
        },
        {kind: "heading", text: "Suspend or end trust"},
        {
            kind: "paragraph",
            text: "Select **Suspend** to block new trusted activity, and **Resume** to clear your suspension. The relationship stays suspended while either organization has a suspension. Select **End trust** to close the relationship. Ending is final and cannot be resumed. Access already granted on accepted Exchanges is not removed.",
        },
        {kind: "heading", text: "Notifications and audit"},
        {
            kind: "paragraph",
            text: "Active organization administrators receive an email and an in-app notification when a request, decision, policy change, suspension, resumption, or ending happens. These are not controlled by notification preferences. Every one of these changes is recorded in both organizations' audit events. See [Audit workspace](audit-workspace-overview).",
        },
    ],
};
