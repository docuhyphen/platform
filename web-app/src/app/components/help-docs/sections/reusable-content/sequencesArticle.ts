import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const sequencesArticle: HelpArticleDefinition = {
    id: "managing-sequences",
    title: "Managing sequences",
    summary: "Create numbered counters, such as reference numbers, that count up each time an Exchange is started.",
    keywords: ["sequence", "counter", "numbering", "reference number", "padding", "prefix", "suffix", "reset", "SEQ"],
    audiences: ["organization-admin"],
    related: ["variables-overview", "using-variable-tokens", "managing-org-variables"],
    blocks: [
        {
            kind: "paragraph",
            text: "A sequence is a named counter for your organization. Put its token, `{{SEQ:KEY}}`, in an Exchange name and the next number is filled in each time someone starts an Exchange. Organization admins manage sequences, and members use them. See [Roles and permissions](role-permission-matrix).",
        },
        {kind: "heading", text: "Create a sequence"},
        {
            kind: "steps",
            items: [
                "Open **Settings** > **Automation** > **Sequences**. This tab appears only inside an organization.",
                "Select **Create Sequence**.",
                "Fill in the fields in the table below. A preview shows what the next value will look like.",
                "Select **Save**.",
            ],
        },
        {
            kind: "table",
            columns: ["Field", "What it does"],
            rows: [
                ["Name", "A label shown in the list and in the token picker."],
                ["Key (uppercase)", "The identifier used in `{{SEQ:KEY}}`. It cannot be changed later."],
                ["Pad width", "The minimum number of digits. A pad width of 3 shows 7 as 007, and 0 means no padding."],
                ["Prefix and Suffix", "Optional text added before or after the number, such as INV- at the start."],
                ["Reset period", "When the counter returns to zero: **Never**, **Yearly**, or **Monthly**."],
            ],
        },
        {kind: "heading", text: "Edit, reset, or delete"},
        {
            kind: "paragraph",
            text: "Open the **More actions** menu on a sequence. **Edit** changes everything except the key. **Reset Counter** sets the counter back to zero, so the next Exchange gets number 1. **Delete** removes the sequence, and any name that still contains its token keeps the token as written. Some changes may ask for a verification code.",
        },
        {kind: "heading", text: "Gaps in numbering"},
        {
            kind: "paragraph",
            text: "A number is used as soon as it is handed out. If starting an Exchange fails afterward, or you reset the counter, that number is skipped, so numbers can have gaps. Do not rely on a sequence being gap-free.",
        },
        {
            kind: "note",
            text: "Sequence tokens work in the Exchange name only. See [Using variable tokens](using-variable-tokens).",
        },
    ],
};
