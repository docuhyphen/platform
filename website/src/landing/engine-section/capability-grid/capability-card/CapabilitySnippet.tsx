import type {ComponentType} from "react";
import type {CapabilitySnippetProps, SnippetProps} from "../../../../model/storySectionModels.ts";
import type {CapabilityId} from "../../../../model/storyProfileModels.ts";
import {AccessSnippet} from "../../../snippets/AccessSnippet.tsx";
import {AuditSnippet} from "../../../snippets/AuditSnippet.tsx";
import {FieldsSnippet} from "../../../snippets/FieldsSnippet.tsx";
import {RequestsSnippet} from "../../../snippets/RequestsSnippet.tsx";
import {WebhookSnippet} from "../../../snippets/WebhookSnippet.tsx";
import {WorkflowScreenshot} from "./workflow-screenshot/WorkflowScreenshot.tsx";

const SNIPPETS: Readonly<Record<Exclude<CapabilityId, "workflow-engine">, ComponentType<SnippetProps>>> = {
    "api-webhooks": WebhookSnippet,
    "information-requests": RequestsSnippet,
    "blueprints-fields": FieldsSnippet,
    "access-governance": AccessSnippet,
    "audit-history": AuditSnippet,
};

export function CapabilitySnippet({capabilityId, demo}: CapabilitySnippetProps)
{
    if (capabilityId === "workflow-engine") return <WorkflowScreenshot/>;

    const Snippet = SNIPPETS[capabilityId];

    return (
        <Snippet
            id={`snippet-${capabilityId}`}
            demo={demo}
        />
    );
}
