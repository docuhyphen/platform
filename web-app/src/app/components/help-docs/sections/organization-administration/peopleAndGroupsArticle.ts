import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const peopleAndGroupsArticle: HelpArticleDefinition = {
    id: "people-and-groups",
    title: "People and groups",
    summary: "Add members, change their roles, deactivate them, and organize them into groups.",
    keywords: ["members", "users", "invite", "add user", "deactivate", "teams", "group roles", "seats", "member capacity"],
    audiences: ["organization-admin"],
    related: ["role-permission-matrix", "organization-administration-overview", "manage-access"],
    blocks: [
        {
            kind: "paragraph",
            text: "Use **People** to manage who belongs to your organization and which roles they hold. Use **Groups/Teams** to collect members into groups that you can pick when you share an Exchange or assign a workflow step. Both are in **Settings** > **Organization** > **Administration**.",
        },
        {kind: "heading", text: "People"},
        {
            kind: "paragraph",
            text: "The **People** tab lists each member with **Person name**, **Email**, **Role**, and **Status**. A **Member capacity** bar above the list shows how many seats you use. When you reach the limit, you cannot add more members until your seats increase.",
        },
        {
            kind: "list",
            items: [
                "Search with **Search by name or email**.",
                "Use **Filter people** to show only **Active** or **Inactive** members, or only members who hold a chosen role.",
                "Use **Sort people** to order by name, email, or status.",
            ],
        },
        {kind: "heading", text: "Add a person"},
        {
            kind: "steps",
            items: [
                "Select **Add person**.",
                "Enter the person's **Email**, **First name**, and **Last name**.",
                "Choose their **Roles**. A person can hold several roles at once.",
                "Select **Add user**.",
            ],
        },
        {kind: "heading", text: "Change roles or deactivate"},
        {
            kind: "steps",
            items: [
                "On the person's row, open **More actions** and select **Edit**.",
                "Change **First name**, **Last name**, or **Roles**. Use the **Deactivate** switch to stop the person from using the organization, or **Activate** to restore them.",
                "Select **Update user**.",
            ],
        },
        {
            kind: "paragraph",
            text: "What each role allows is in [Roles and permissions](role-permission-matrix).",
        },
        {kind: "heading", text: "Groups"},
        {
            kind: "paragraph",
            text: "The **Groups/Teams** tab lists each group with its members and **Status**. Search with **Search by group or member**, filter with **Filter by status**, and sort with **Sort groups**.",
        },
        {
            kind: "steps",
            items: [
                "Select **Create group**.",
                "Enter a **Group name**.",
                "Under **Add members**, type a name or email and pick each person. Add at least one member.",
                "Set each member's **Group role**: Owner, Manager, Member, or Observer.",
                "Select **Create group** in the dialog.",
            ],
        },
        {
            kind: "paragraph",
            text: "To change a group, open **More actions** on its row and select **Edit** or **Delete**. In the editor, the **Disable** switch turns a group off without deleting it, and **Update group** saves your changes.",
        },
        {
            kind: "note",
            text: "Group roles apply only inside that group. Owners and Managers can change the group and its members; Members and Observers can see it. To let partner organizations find a group, see [Trusted Organizations](trusted-organizations-administration).",
        },
    ],
};
