import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const personalGroupsArticle: HelpArticleDefinition = {
    id: "personal-groups",
    title: "Personal groups",
    summary: "Save sets of people you work with often and send an Exchange to a whole group at once.",
    keywords: ["my groups", "team", "contacts", "members", "recipients", "address book", "distribution list"],
    audiences: ["everyone"],
    related: ["starting-an-exchange", "manage-access", "people-and-groups", "profile-settings"],
    blocks: [
        {
            kind: "paragraph",
            text: "A personal group is a named list of people that only you manage. Use it instead of picking the same people each time you start an Exchange. Open **Settings** > **Personal** > **Groups**. Organization admins manage organization-wide groups separately. See [People and groups](people-and-groups).",
        },
        {kind: "heading", text: "Create a group"},
        {
            kind: "steps",
            items: [
                "Select **Create Group**.",
                "Enter a **Group Name** and, if you like, a **Description**.",
                "Under **Members**, type a name or email and select people to add. Add at least one member.",
                "Select **Create**.",
            ],
        },
        {
            kind: "note",
            text: "Only people in your contacts who have a registered account can be added. A contact who has not finished registering shows a message and cannot be selected yet.",
        },
        {kind: "heading", text: "Change a group or its members"},
        {
            kind: "steps",
            items: [
                "In the table, open **More actions** on the group and select **Manage Group**.",
                "Edit the **Group Name** or **Description**.",
                "To add people, search under **Add Members**, select them, and select **Add Members**.",
                "To remove someone, select **Remove member** beside them and confirm with **Remove**.",
            ],
        },
        {
            kind: "paragraph",
            text: "The table lists each group's **Name**, **Members**, and **Status** (Active or Inactive). To delete a group, open **More actions**, select **Delete**, and confirm. Deleting cannot be undone.",
        },
        {kind: "heading", text: "Use a group on an Exchange"},
        {
            kind: "paragraph",
            text: "When you choose recipients for a new Exchange, select **My Groups** and pick one of your active groups. If you have none, the page points you to **Settings** > **Personal** > **Groups** to create one first. See [Starting an Exchange](starting-an-exchange).",
        },
    ],
};
