import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const startingAnExchangeArticle: HelpArticleDefinition = {
    id: "starting-an-exchange",
    title: "Starting an Exchange",
    summary: "Create an Exchange, add documents, choose who receives it, and send it.",
    keywords: ["create", "new exchange", "send", "recipient", "invite", "share", "request documents", "send documents", "trusted organization"],
    audiences: ["everyone"],
    related: ["using-blueprints", "manage-access", "exchange-document-cards", "using-exchange-fields"],
    blocks: [
        {
            kind: "paragraph",
            text: "Starting an Exchange sends a named set of documents to one or more recipients. You choose who receives it, what they can do, and which documents it holds. The Exchange is **Pending** until the recipient accepts it.",
        },
        {kind: "heading", text: "Open the start dialog"},
        {
            kind: "paragraph",
            text: "Select **Start Exchange** to open the dialog. Its menu button offers **Request documents** and **Send documents**, which only change the dialog title, and **From blueprint** when you can use blueprints. **From blueprint** opens a list of blueprints and fills the dialog from the one you choose. See [Starting an Exchange from a blueprint](using-blueprints).",
        },
        {kind: "heading", text: "Fill in the dialog"},
        {
            kind: "steps",
            items: [
                "On **Recipients & Participants**, choose who receives the Exchange (see below).",
                "On **Details**, enter the **Exchange Name**, an optional **Description**, and an optional **Message to recipients**.",
                "On **Business Fields**, choose a **Business schema** and fill in its values. This step appears only when your plan includes business fields and a schema is available to you. See [Using fields on an Exchange](using-exchange-fields).",
                "On **Documents**, select **Add document** to name a document and set its type. Turn on **Restrict upload type** to limit what can be uploaded, and select **Required** when the recipient must provide it. Select **Pick from library** to add documents from your Document Library. See [Document Library](document-library-overview).",
                "On **Options**, set which document actions recipients may take, and turn on **Require recipient sign in** if the recipient must sign in. See [Managing access and permissions](manage-access).",
                "Select **Start Exchange**.",
            ],
        },
        {kind: "heading", text: "Choosing recipients"},
        {
            kind: "table",
            columns: ["Choice", "Use it to send to"],
            rows: [
                ["People", "Someone by name or email. You can pick a recent contact or type an email address, including for a person without an account."],
                ["My groups", "One of your personal groups."],
                ["My organization", "A person or a group, team, or department in your organization. It appears only when you belong to a verified, active organization."],
                ["Trusted Organization", "A member or published group of a partner organization. It appears only when your role allows it."],
            ],
        },
        {kind: "heading", text: "Sending to a Trusted Organization"},
        {
            kind: "steps",
            items: [
                "Select **Trusted Organization** and choose the partner organization.",
                "Choose **Person by exact email** or **Published group**.",
                "For a person, enter the complete work email and select **Verify membership**. This is an exact lookup, not a directory search, and nothing is suggested as you type. A verified person shows **Membership verified by** the organization.",
                "For a group, choose one of the groups the partner organization has published. You never see who belongs to it.",
            ],
        },
        {
            kind: "paragraph",
            text: "A verified person must sign in and accept. A published group waits for one of its Owners or Managers to accept. If a verification expires, verify the email again before you continue.",
        },
        {kind: "heading", text: "Roles, participants, and plans"},
        {
            kind: "paragraph",
            text: "Under the recipient choice you can pick the recipient's role, with **Auto** as the default. Free keeps one primary recipient, while Personal and Business can add participants and use advanced constraints. See [Plans and allowances](plans-and-allowances).",
        },
        {kind: "heading", text: "Save your setup as a blueprint"},
        {
            kind: "paragraph",
            text: "Select **Save as blueprint** in the dialog header to keep the current setup for next time. Choose where to **Save to** (**My blueprints** or **Organization**), then enter a **Name**, a **Summary**, and **Tags**.",
        },
        {
            kind: "note",
            text: "When the Exchange has started, select **Create another** to start a new one or **Close** to return to the list.",
        },
    ],
};
