import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const variablesOverviewArticle: HelpArticleDefinition = {
    id: "variables-overview",
    title: "Variables and sequences overview",
    summary: "Placeholders that fill in names, dates, and numbers automatically when an Exchange is created.",
    keywords: ["variables", "tokens", "placeholders", "merge fields", "system variables", "sequence", "counter", "dynamic text"],
    audiences: ["everyone"],
    related: ["using-variable-tokens", "blueprint-overview", "reusable-content-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "A variable is a named placeholder written as `{{TOKEN}}`. When an Exchange is created, each placeholder is replaced with its value, so blueprints can carry names, dates, and counters without hardcoding values that change every time.",
        },
        {kind: "heading", text: "Kinds of variables"},
        {
            kind: "table",
            columns: ["Kind", "Token looks like", "Who manages it"],
            rows: [
                ["System variables", "`{{CURRENT_DATE}}`", "Built in, no setup. See the table below."],
                ["Personal variables", "`{{KEY}}`", "You. Only you can see them. See [Managing personal variables](managing-personal-variables)."],
                ["Organization variables", "`{{KEY}}`", "Organization admins. See [Managing organization variables](managing-org-variables)."],
                ["Sequences", "`{{SEQ:KEY}}`", "Organization admins. See [Managing sequences](managing-sequences)."],
            ],
        },
        {kind: "heading", text: "System variables"},
        {
            kind: "table",
            columns: ["Token", "Value"],
            rows: [
                ["`{{USER_FIRST_NAME}}`", "First name of the person starting the Exchange"],
                ["`{{USER_LAST_NAME}}`", "Last name of that person"],
                ["`{{USER_FULL_NAME}}`", "Full name of that person"],
                ["`{{USER_EMAIL}}`", "Email address of that person"],
                ["`{{ORG_NAME}}`", "Name of your organization"],
                ["`{{ORG_REG_NUMBER}}`", "Registration number of your organization"],
                ["`{{CURRENT_DATE}}`", "Today's date, such as 2026-06-21"],
                ["`{{CURRENT_YEAR}}`", "The current year, such as 2026"],
                ["`{{CURRENT_MONTH}}`", "The month name, such as June"],
                ["`{{CURRENT_MONTH_NUMBER}}`", "The month as two digits, such as 06"],
            ],
        },
        {kind: "heading", text: "Where to find them"},
        {
            kind: "paragraph",
            text: "Open **Settings** > **Automation** > **Variables**. Its tabs are **My variables**, **Organization** (inside an organization), and **Platform**, which lists the system variables for reference. Organization admins also see **Sequences** under **Automation**, which appears only inside an organization. Free plans do not include variables and sequences. See [Plans and allowances](plans-and-allowances).",
        },
        {
            kind: "paragraph",
            text: "To use a variable in a name, description, or document title, see [Using variable tokens](using-variable-tokens).",
        },
    ],
};
