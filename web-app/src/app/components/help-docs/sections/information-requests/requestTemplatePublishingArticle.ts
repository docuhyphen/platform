import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestTemplatePublishingArticle: HelpArticleDefinition = {
    id: "request-template-publishing",
    title: "Publishing templates and conditional answers",
    summary: "Save and publish an Information Request template, resolve conflicts, and understand what happens to hidden answers.",
    keywords: ["publish", "save draft", "conflict", "hidden answers", "retain", "clear", "archive", "progress", "validation"],
    audiences: ["everyone"],
    plans: ["Personal", "Business"],
    group: "Templates",
    related: ["request-templates", "request-template-versions", "request-submission"],
    blocks: [
        {
            kind: "paragraph",
            text: "Publishing freezes a draft into a version that requests are made from. Later changes need a new draft. This article covers saving, publishing, and what a template does with answers that a condition hides.",
        },
        {kind: "heading", text: "Save and publish"},
        {
            kind: "steps",
            items: [
                "Select **Save draft** to keep your changes.",
                "Read **Before publishing**. It lists anything that would stop the draft from being published. Select **Show** beside an entry to open the part it names.",
                "When nothing is listed, select **Publish**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Publishing also checks that the selected schema is still available to the template, supports Information Requests, and holds every field the draft collects. If not, the version stays a draft so you can choose a different schema. Leaving the editor with unsaved changes asks first.",
        },
        {kind: "heading", text: "When someone else changed the draft"},
        {
            kind: "paragraph",
            text: "If someone saved or published the draft after you opened it, your save or publish is refused so it cannot overwrite their work. Choose one of:",
        },
        {
            kind: "list",
            items: [
                "**Keep my changes** saves your version over the latest draft.",
                "**Open latest draft** discards your changes and opens theirs.",
            ],
        },
        {
            kind: "paragraph",
            text: "A platform template is a starting point that requests never use directly. Open it and select **Copy as a new template** to copy it into **My templates** or your organization. See [Template versions and copies](request-template-versions).",
        },
        {kind: "heading", text: "Conditional answers"},
        {
            kind: "paragraph",
            text: "An item asked only when a condition is true is shown only while the condition holds. When it turns false, the item's answers leave the active response, and they count as missing for other conditions. Each repeated entry is checked on its own. The template says what happens to the hidden answers:",
        },
        {
            kind: "list",
            items: [
                "Retain: **Keep hidden answers securely**. The answers and their files stay in the record and come back intact when the condition holds again.",
                "Clear: **Clear hidden answers after confirmation**. A save that would hide answers holding data or files is held until you confirm each one. Cleared answers come back empty.",
                "Archive: **Archive hidden answers outside the response**. The answer is copied into stored history and cleared without asking. It is not restored and is not shown in the workspace or in record exports.",
            ],
        },
        {
            kind: "paragraph",
            text: "A condition never clears or archives another party's answer, or one that a submission already holds. Every hide, clear, archive, and return is recorded in the request's audit history.",
        },
        {kind: "heading", text: "Progress"},
        {
            kind: "paragraph",
            text: "Progress shows how many counted answers are complete out of all counted answers. Every required item counts, and an optional item counts once it is answered. A conditional item whose condition is not true, and an unanswered optional item, are left out of both numbers. A typed answer is complete when its field has a current answer or the respondent saved an allowed alternative, such as not applicable, with a reason. An answer returned for correction counts as not complete until it changes.",
        },
    ],
};
