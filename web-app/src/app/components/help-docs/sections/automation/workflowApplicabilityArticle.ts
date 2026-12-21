import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const workflowApplicabilityArticle: HelpArticleDefinition = {
    id: "workflow-applicability",
    title: "Limiting when a workflow runs",
    summary: "Run an organization workflow only for Exchanges or answers that match conditions you set.",
    keywords: ["applicability", "conditions", "filter", "field conditions", "schema", "answers", "skipped", "scope", "only when"],
    audiences: ["organization-admin"],
    plans: ["Business"],
    group: "Workflows",
    related: ["trigger-events", "request-trigger-events", "using-exchange-fields", "building-a-workflow"],
    blocks: [
        {
            kind: "paragraph",
            text: "By default a workflow runs every time its trigger happens. **Applicability** lets you narrow that down, for example to Exchanges of one kind. It is available for organization workflows only. Workflows in **My workflows** and platform templates always run for every trigger.",
        },
        {kind: "heading", text: "Limit by Exchange fields"},
        {
            kind: "steps",
            items: [
                "Open an organization workflow in the designer and select the **Applicability** card.",
                "Under **Schema**, choose the schema whose fields you want to test. See [Fields and schemas](fields-overview).",
                "Under **Add condition**, choose a field.",
                "Pick an operator and, for most operators, enter a value. **is empty** and **is not empty** need no value.",
                "Add as many conditions as you need. Remove one with **Remove condition**.",
            ],
        },
        {
            kind: "paragraph",
            text: "The operators offered depend on the field type. They include **equals**, **does not equal**, **is less than**, **is at most**, **is greater than**, **is at least**, **contains**, **starts with**, **is any of**, **is none of**, **is empty**, and **is not empty**.",
        },
        {kind: "heading", text: "Limit by request answers"},
        {
            kind: "paragraph",
            text: "Exchange field conditions do not apply to Information Request triggers. If the trigger involves a submitted response, such as **Information Request: Request: Submit**, the card offers conditions on the answers instead. Choose a **Template**, then choose a typed answer under **Add condition** and set its operator and value. For other request triggers the workflow runs for every event. See [Information Request trigger events](request-trigger-events).",
        },
        {kind: "heading", text: "When a workflow is skipped"},
        {
            kind: "list",
            items: [
                "Every condition must match. If any one fails, the workflow does not run for that Exchange or request.",
                "A condition that cannot be checked counts as failed. For example, the Exchange has no schema, or the field no longer exists.",
                "A field nobody has answered fails every comparison. It matches only **is empty**.",
                "Fill in the fields before the trigger happens. For Exchanges, that means the fields step when starting the Exchange.",
            ],
        },
        {kind: "heading", text: "Example"},
        {
            kind: "paragraph",
            text: "On a schema that has a **Category** field, add the condition **Category** **equals** **Onboarding**. The workflow then starts only for Exchanges whose **Category** is Onboarding.",
        },
    ],
};
