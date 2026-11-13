import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestTriggerEventsArticle: HelpArticleDefinition = {
    id: "request-trigger-events",
    title: "Information Request trigger events",
    summary: "The moments in an Information Request that can start a workflow, and which workflows run.",
    keywords: ["trigger", "information request", "submission", "overdue", "issued", "correction", "expire", "cancelled", "superseded"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["trigger-events", "workflow-applicability", "request-issuing", "request-review"],
    blocks: [
        {
            kind: "paragraph",
            text: "A workflow can start from an Information Request instead of an Exchange. Pick one of these triggers in the **When does this workflow run?** list of the designer. They appear in the list only when your workspace's plan includes Information Requests.",
        },
        {kind: "heading", text: "Triggers"},
        {
            kind: "table",
            columns: ["Trigger", "When it runs"],
            rows: [
                ["**Information Request: Request: Issue**", "The request is issued to its parties."],
                ["**Information Request: Request: View**", "A responding party opens the issued request for the first time."],
                ["**Information Request: Request: Start**", "A responding party first saves an answer, file, confirmation, or submission."],
                ["**Information Request: Request: Submit**", "A response is submitted."],
                ["**Information Request: Request: Correction**", "A review sends items back for correction."],
                ["**Information Request: Request: Close**", "The request is satisfied and closed."],
                ["**Information Request: Request: Expire**", "The request expires."],
                ["**Information Request: Request: Cancel**", "The request is cancelled."],
                ["**Information Request: Request: Supersede**", "Another request replaces it."],
                ["**Information Request: Request: Overdue**", "A due date on the request passes."],
            ],
        },
        {kind: "heading", text: "Whose workflows run"},
        {
            kind: "list",
            items: [
                "A request owned by an organization starts that organization's active workflows for the trigger.",
                "A request you own personally starts your own active workflows from **My Workflows**.",
                "If the owner has no active workflow for the trigger, the active platform workflows run instead.",
                "If a workflow cannot start, for example because its first step names a person who no longer exists, none of it runs and the request's operations record shows the automation as skipped.",
                "A running workflow stops when its request is cancelled, replaced, or expires, or when its Exchange is rejected, rescinded, or deleted.",
            ],
        },
        {kind: "heading", text: "Fields you can use"},
        {
            kind: "paragraph",
            text: "Every request trigger gives you the request, its Exchange, its template version, the owning organization, and the request's state. Submit, Correction, and Close also give you the submitted response. Submit adds its number and stage, Correction adds the review and how many items came back, and Overdue adds which due date passed and when.",
        },
        {kind: "heading", text: "Limiting by answers"},
        {
            kind: "paragraph",
            text: "Exchange field conditions do not apply to request triggers. For an organization workflow with a trigger that names a submitted response, you can instead limit the workflow by the answers it contains. See [Limiting when a workflow runs](workflow-applicability).",
        },
    ],
};
