import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const usingHelpArticle: HelpArticleDefinition = {
    id: "using-help",
    title: "Using Help and keyboard shortcuts",
    summary: "Open Help, find articles, share links to them, resize the panel, and use the keyboard shortcuts.",
    keywords: ["F1", "search help", "contents", "copy link", "resize", "documentation", "shortcut", "keyboard", "help panel", "info button"],
    audiences: ["everyone"],
    related: ["help-starter-guide", "key-concepts", "faq"],
    blocks: [
        {
            kind: "paragraph",
            text: "Help is a panel beside the app that explains the screen you are on. It stays open while you work, so you can follow an article and use the app at the same time.",
        },
        {kind: "heading", text: "Open Help"},
        {
            kind: "list",
            items: [
                "Press **F1** to open or close Help. On some Mac keyboards, press **Fn** + **F1**.",
                "Or select **Help** in the account menu.",
                "In Settings, select **Help for this page** below the Settings menu to open the article for the selected tab. On small screens, use the info button beside the page name.",
                "Some dialogs have an info button, for example Managing access, field definitions, and the workflow designer.",
            ],
        },
        {
            kind: "paragraph",
            text: "Help opens on the article for the screen you are on when there is one. Otherwise it opens on the last article you read.",
        },
        {kind: "heading", text: "Move around"},
        {
            kind: "paragraph",
            text: "The buttons in the header each show a tooltip.",
        },
        {
            kind: "table",
            columns: ["Button", "What it does"],
            rows: [
                ["**Back** and **Forward**", "Return to articles you opened earlier and go on again."],
                ["**Contents**", "Browse every section and article."],
                ["**Copy link**", "Copy a link that opens DocuHyphen with this article in Help."],
                ["**Close**", "Close the panel."],
            ],
        },
        {
            kind: "paragraph",
            text: "Select the section name in the breadcrumb above the title to open that section in Contents. When the panel is wide, Contents stays open beside the article.",
        },
        {kind: "heading", text: "Search"},
        {
            kind: "paragraph",
            text: "Search looks through titles, summaries, keywords, and the text of every article. Each result shows its section and a matching snippet.",
        },
        {kind: "heading", text: "Reading an article"},
        {
            kind: "list",
            items: [
                "Badges under the title show who an article is for (**Respondents**, **Organization admins**, **App Admins**) and which plans include the feature. See [Plans and allowances](plans-and-allowances).",
                "Each article ends with **Related articles** and **Previous** and **Next** buttons that follow the reading order.",
            ],
        },
        {kind: "heading", text: "Resize the panel"},
        {
            kind: "paragraph",
            text: "Drag the handle on the panel's left edge, or focus the handle and use the arrow keys. The width and the last article you read are remembered on this device.",
        },
        {kind: "heading", text: "Keyboard shortcuts"},
        {
            kind: "table",
            columns: ["Keys", "What they do"],
            rows: [
                ["**F1**", "Open or close Help. This is the only app-wide shortcut."],
                ["**Left** and **Right** arrow keys", "With the resize handle focused, make the panel wider or narrower."],
                ["**Home** and **End**", "With the resize handle focused, set the panel to its narrowest or widest size."],
            ],
        },
        {kind: "heading", text: "If you opened a link without signing in"},
        {
            kind: "paragraph",
            text: "When you open an Exchange or Information Request from an email link without signing in, select **Help** on that page to see the articles written for people responding. See [Responding to an Exchange](responding-to-an-exchange).",
        },
    ],
};
