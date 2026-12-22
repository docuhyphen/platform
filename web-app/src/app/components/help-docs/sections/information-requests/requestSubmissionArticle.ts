import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestSubmissionArticle: HelpArticleDefinition = {
    id: "request-submission",
    title: "Answering and submitting",
    summary: "Answer the questions in a request, save your work, and submit it for review.",
    keywords: ["answer", "submit", "save", "not applicable", "unavailable", "repeated section", "correction", "earlier answer", "respond"],
    audiences: ["everyone", "respondent"],
    group: "Responding",
    related: ["request-access", "request-evidence", "request-submission-confirmations"],
    blocks: [
        {
            kind: "paragraph",
            text: "When you have the information a request asks for, you answer each item, review your answers, and submit them. A submission is a permanent record of what you provided: your answers, the file versions, and the confirmations you gave.",
        },
        {kind: "heading", text: "Answer the items"},
        {
            kind: "paragraph",
            text: "The request lists its sections and how many required answers each still needs. Select a section to open its first item. A document item counts once a file is attached or another answer is chosen. If nothing in the request is yours to answer, the page says so.",
        },
        {
            kind: "paragraph",
            text: "Most items take a value. Depending on the template, an item may also allow **Partly provided**, **Not applicable**, **Unavailable**, **Exception requested**, **Provided elsewhere**, or **Waived**. These ask for a reason, and the answer is saved once you type it. A provided answer can also have an optional **Note**.",
        },
        {kind: "heading", text: "Repeated sections"},
        {
            kind: "paragraph",
            text: "Some sections repeat, for example one entry for each item you are reporting on. The template sets the minimum and maximum number of entries.",
        },
        {
            kind: "list",
            items: [
                "Select **Add** to create another entry. It is unavailable once the maximum is reached.",
                "Use the up and down arrows to move an entry within its list.",
                "Use the delete button to remove an entry. You are asked to confirm, and entries inside it are removed too. You cannot delete an entry below the minimum or one that holds an answer already submitted.",
            ],
        },
        {kind: "heading", text: "Save your work"},
        {
            kind: "paragraph",
            text: "Answers save automatically a couple of seconds after your last change. Select **Save responses** to save at once. The status beside it tells you whether changes are waiting or saved. If a save is refused, the message names each answer affected and links to it.",
        },
        {
            kind: "paragraph",
            text: "If an answer was changed somewhere else, for example on another device, **Answers saved elsewhere** shows the latest saved answer. Select **Keep saved answer** to use it, or **Save responses** to replace it with yours.",
        },
        {kind: "heading", text: "Use an earlier accepted answer"},
        {
            kind: "paragraph",
            text: "If the requester already accepted an answer about the same subject, the item shows **An earlier accepted answer is available**, with how it was accepted and how long it is valid. Tick **I confirm this answer is still accurate** and select **Use this answer** to save it as your answer. Nothing is used until you do both.",
        },
        {kind: "heading", text: "Review and submit"},
        {
            kind: "steps",
            items: [
                "Open **Review and submit**. It lists anything that still blocks the submission, such as an unanswered item, a file that does not meet the request, or a missing confirmation. Each one links to its item.",
                "Check the summary of your answers, written in words with any reason or note. If it cannot load, select **Try again**.",
                "Select **Submit**. It becomes available once everything is complete and nothing is still saving or sending.",
            ],
        },
        {
            kind: "paragraph",
            text: "If something changed after you reviewed, for example a check on a file, you are asked to review again before the submission goes through.",
        },
        {kind: "heading", text: "After a correction is requested"},
        {
            kind: "paragraph",
            text: "When a reviewer returns a part for correction, **Review and submit** opens on that part and **Part to submit** marks it as returned. Change each returned answer, give any confirmations again, then select **Submit again**.",
        },
        {
            kind: "note",
            text: "While a request is closed, cancelled, replaced, expired, or paused, answers cannot be changed.",
        },
    ],
};
