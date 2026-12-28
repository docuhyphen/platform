import type {CapabilityOverview} from "../../model/storyProfileModels.ts";

export const capabilityOverviews: readonly CapabilityOverview[] = [
    {
        id: "information-requests",
        title: "Information Requests",
        surfaceSummary: "Ask once. See what is still missing.",
        readingHeading: "Ask once, and see exactly what is missing",
        overview: "An Information Request lists every answer and file you need, who must provide it, and by when. The other party responds from a secure link and you verify each item as it arrives.",
        takeaway: "Outside parties see only what you asked them for, and you see what is still open.",
    },
    {
        id: "workflow-engine",
        title: "Workflow engine",
        surfaceSummary: "Each outcome takes its own path.",
        readingHeading: "Rules that move the work forward",
        overview: "You draw the process once in a visual designer: which conditions apply, who decides, where each outcome leads, and what happens when a deadline passes.",
        takeaway: "Every Exchange follows the workflow you published, so nobody has to remember the next step.",
    },
    {
        id: "api-webhooks",
        title: "API & webhooks",
        surfaceSummary: "Your other systems hear the outcome.",
        readingHeading: "Your other systems hear about it straight away",
        overview: "When a decision is made, DocuHyphen sends a webhook carrying the outcome, the verified fields, and the document references your other system needs. Nobody retypes a value.",
        takeaway: "DocuHyphen works on its own and hands over cleanly to the systems you already run.",
    },
    {
        id: "blueprints-fields",
        title: "Blueprints & fields",
        surfaceSummary: "Start with everything already set up.",
        readingHeading: "Start the tenth one exactly like the first",
        overview: "A Blueprint holds the documents, participants, fields, and workflow for a process you repeat. Business Fields keep the key values typed and searchable, and sequences number each Exchange for you.",
        takeaway: "Improve the Blueprint once and every new Exchange starts from the better version.",
    },
    {
        id: "access-governance",
        title: "Access & governance",
        surfaceSummary: "Everyone sees only their part.",
        readingHeading: "Each person sees their part, and only their part",
        overview: "Give people and groups a role on each Exchange, then limit downloads, set an expiry, or watermark what they open. Access can be withdrawn at any point.",
        takeaway: "Sharing outside your organization stays under your control after the document leaves your desk.",
    },
    {
        id: "audit-history",
        title: "Audit history",
        surfaceSummary: "Who, what, and when, already written down.",
        readingHeading: "The answer to who, what, and when",
        overview: "Uploads, field changes, decisions, and webhook deliveries land in one ordered history for each Exchange. You can read it on screen or export it when someone asks for proof.",
        takeaway: "The record builds itself while people work, so there is nothing to assemble afterwards.",
    },
];
