import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const assigneesArticle: HelpArticleDefinition = {
    id: "assignees-and-portability",
    title: "Choosing assignees",
    summary: "Choose who approves, is notified, or takes over a step, and keep workflows reusable.",
    keywords: ["assignee", "approver", "organization role", "group members", "specific user", "recipient", "initiator", "portable", "duplicate"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["step-types", "building-a-workflow", "sla-and-escalations", "managing-workflows"],
    blocks: [
        {
            kind: "paragraph",
            text: "Assignees are the people a step involves: the approvers on an Approval step, the recipients of a Notification step, and the people an escalation hands over to. You set them in the **Assignees** section of a step, or under **Escalation targets** when a missed deadline escalates.",
        },
        {
            kind: "paragraph",
            text: "Select **Add Assignee**, then choose an **Assignee type**.",
        },
        {
            kind: "table",
            columns: ["Assignee type", "Who it reaches", "What you choose"],
            rows: [
                ["**Organization Role**", "Everyone who holds that role in an organization.", "The role, and the organization. The default is **Caller's organization**."],
                ["**App Role**", "Everyone who holds a platform-wide role such as App User.", "The role under **Select app role...**."],
                ["**Group Members**", "Members of a group who hold a role in that group.", "The group, and a **Group role**: Owner, Manager, Member, or Observer."],
                ["**Specific User**", "One named person.", "The person, found with **Find a user**."],
            ],
        },
        {
            kind: "paragraph",
            text: "**Specific User** and **Group Members** are not offered when you edit a platform template.",
        },
        {kind: "heading", text: "Choosing from the trigger"},
        {
            kind: "paragraph",
            text: "The organization and group lists also offer values taken from the Exchange that started the workflow. These end with **(from trigger)**, such as the primary recipient's group, and the initiator's organization appears as **Caller's organization**. The choices depend on the trigger you picked. See [Exchange trigger events](trigger-events).",
        },
        {kind: "heading", text: "Duplicating and portability"},
        {
            kind: "paragraph",
            text: "A named person belongs to one organization, so a workflow that names people cannot be used as it is by anyone else. When a workflow is duplicated, every **Specific User** is replaced with the **Organization Admin** role in the duplicate owner's organization, and you should review the result. See [Editing, duplicating, and deleting workflows](managing-workflows).",
        },
        {kind: "heading", text: "Good habits"},
        {
            kind: "list",
            items: [
                "Prefer roles and groups to named people. Then nothing breaks when someone leaves.",
                "Use **Caller's organization** instead of picking your own organization by name.",
                "On an acceptance workflow, use the recipient group from the trigger instead of a fixed group.",
                "Keep **Specific User** for one-off cases that nobody else will copy.",
            ],
        },
    ],
};
