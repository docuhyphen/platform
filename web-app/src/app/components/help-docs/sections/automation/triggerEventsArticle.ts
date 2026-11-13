import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const triggerEventsArticle: HelpArticleDefinition = {
    id: "trigger-events",
    title: "Exchange trigger events",
    summary: "The moments in an Exchange that can start a workflow, and what each one is for.",
    keywords: ["trigger", "event", "draft submitted", "acceptance pending", "activated", "ending", "recipient acceptance", "when workflow runs"],
    audiences: ["everyone"],
    plans: ["Business"],
    group: "Workflows",
    related: ["building-a-workflow", "recipient-workflows", "workflow-applicability", "exchange-lifecycle"],
    blocks: [
        {
            kind: "paragraph",
            text: "A trigger is the moment that starts a workflow. You choose one trigger for each workflow in the **When does this workflow run?** list of the designer. When that moment happens on an Exchange, every active workflow that matches it starts for that Exchange. Triggers for Information Requests are in [Information Request trigger events](request-trigger-events).",
        },
        {kind: "heading", text: "Triggers on the sender side"},
        {
            kind: "table",
            columns: ["Trigger", "When it runs", "Typical use", "Fields you can use"],
            rows: [
                ["**Exchange: Draft Submitted**", "As soon as a new Exchange is created, before the recipient is told.", "Internal approval before anything is sent.", "**Initiator**, **Org**"],
                ["**Exchange: Acceptance Pending**", "After the sender stage, while the Exchange waits for its recipient to accept.", "Approve, notify, or remind before the Exchange becomes Active.", "**Recipient**, **Recipient Group**, **Initiator**, **Org**, **Recipient Type** (Email, App User, or Group)"],
                ["**Exchange: Activated**", "When the Exchange becomes **Active**.", "Notify collaborators or start follow-up work.", "**Initiator**, **Org**"],
                ["**Exchange: Ending**", "When someone asks to end the Exchange. It stays as it is until the workflow finishes.", "Completion checklist or final sign-off.", "**Initiator**, **Org**"],
            ],
        },
        {
            kind: "paragraph",
            text: "**Initiator** is the person who started the Exchange and **Org** is the organization they belong to. You can use these fields in [conditions](workflow-applicability) and when [choosing assignees](assignees-and-portability).",
        },
        {kind: "heading", text: "Triggers on the recipient side"},
        {
            kind: "paragraph",
            text: "**Exchange: Received**, **Exchange: Received Activated**, and **Exchange: Received Ending** run in the recipient's organization for Exchanges it receives. They also offer the **Recipient Org** field. See [Recipient-side workflows](recipient-workflows).",
        },
        {kind: "heading", text: "How acceptance works"},
        {
            kind: "list",
            items: [
                "An Exchange waits for its primary recipient to accept before it becomes **Active**. This is the default.",
                "**Exchange: Acceptance Pending** runs while it waits. If a matching workflow is active, the acceptance goes through that workflow. If none is, the recipient's acceptance alone makes the Exchange **Active**.",
                "An Exchange sent to a person or group in a Trusted Organization always waits for acceptance.",
                "A recipient who accepts with an access code instead of an account also goes through the acceptance workflow.",
                "If a **Draft Submitted** workflow is running, the Exchange waits for it to finish before acceptance begins.",
            ],
        },
        {
            kind: "paragraph",
            text: "See [Responding to an Exchange](responding-to-an-exchange) for what the recipient sees.",
        },
    ],
};
