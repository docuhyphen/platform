import type {StoryProfileSlug} from "../../model/storyProfileModels.ts";
import type {WorkspaceDemoData} from "../../model/workspaceDemoModels.ts";

export const storyWorkspaceCatalogB = {
    healthcare: {
        persona: {name: "Dr. Amelia Nolan", organization: "Cedar Grove Family Medicine", organizationShortName: "CGFM"},
        exchanges: [
            {code: "CLM-622", title: "Specialist Referral & Claim Authorization", summary: "Review results before authorization.", updated: "Today"},
            {code: "CLM-615", title: "Patient Record Transfer", summary: "Hand over records to the new provider.", updated: "Yesterday"},
        ],
        documents: [
            {title: "Patient Referral Summary"},
            {title: "Signed Patient Consent"},
        ],
        previewSrc: "/demo-previews/healthcare-medical-practices.svg",
        businessFields: [
            {label: "Specialty", value: "Gastroenterology"},
            {label: "Priority", value: "Expedited"},
            {label: "Referring provider", value: "Cedar Grove Family Medicine"},
            {label: "Case reference", value: "CLM-622"},
        ],
        informationRequests: [
            {label: "Recent test results", respondent: "Referring practice", outcome: "Satisfied"},
            {label: "Signed consent", respondent: "Patient", outcome: "Satisfied with exception"},
            {label: "Medication history", respondent: "Patient", outcome: "Satisfied"},
        ],
        workflowSteps: [
            {kind: "intake", title: "Intake verified", detail: "All records are in"},
            {kind: "condition", title: "Condition matched", detail: "Referral criteria met"},
            {kind: "decision", title: "Clinical reviewer decision", detail: "Each outcome takes its own path"},
            {kind: "webhook", title: "Practice & Claims webhook", detail: "Sends the outcome and verified fields"},
        ],
        auditEntries: [
            {time: "11:42", title: "Webhook delivered (200 OK)", detail: "Practice & Claims received the outcome"},
            {time: "11:41", title: "Decision recorded", detail: "Clinical reviewer decided on CLM-622"},
            {time: "11:26", title: "Evidence reviewed", detail: "3 items decided, 1 with an exception"},
            {time: "09:05", title: "Exchange started", detail: "Dr. Amelia Nolan applied the Blueprint"},
        ],
    },
    accounting: {
        persona: {name: "Evelyn Finch", organization: "Alder & Finch Advisory LLP", organizationShortName: "A&F"},
        exchanges: [
            {code: "AUD-419", title: "Annual Audit Fieldwork & Review", summary: "Complete fieldwork for Northstar Industrial.", updated: "Today"},
            {code: "TAX-203", title: "Corporate Tax Return", summary: "Collect records for this year's filing.", updated: "Yesterday"},
        ],
        documents: [
            {title: "Quarterly Financial Report"},
            {title: "Adjusted Trial Balance"},
        ],
        previewSrc: "/demo-previews/accounting-audit-firms.svg",
        businessFields: [
            {label: "Client", value: "Northstar Industrial"},
            {label: "Year end", value: "30 June 2026"},
            {label: "Materiality", value: "R 425,000"},
            {label: "Engagement type", value: "Annual audit"},
        ],
        informationRequests: [
            {label: "Bank confirmations", respondent: "Northstar Industrial", outcome: "Satisfied"},
            {label: "Fixed asset register", respondent: "Northstar Industrial", outcome: "Satisfied with exception"},
            {label: "Management representation", respondent: "Northstar Industrial", outcome: "Satisfied"},
        ],
        workflowSteps: [
            {kind: "intake", title: "Intake verified", detail: "All schedules are in"},
            {kind: "condition", title: "Condition matched", detail: "Materiality review complete"},
            {kind: "decision", title: "Engagement partner decision", detail: "Each outcome takes its own path"},
            {kind: "webhook", title: "Working Papers & Billing webhook", detail: "Sends the outcome and verified fields"},
        ],
        auditEntries: [
            {time: "11:42", title: "Webhook delivered (200 OK)", detail: "Working Papers & Billing received the outcome"},
            {time: "11:41", title: "Decision recorded", detail: "Engagement partner decided on AUD-419"},
            {time: "11:26", title: "Evidence reviewed", detail: "3 items decided, 1 with an exception"},
            {time: "09:05", title: "Exchange started", detail: "Evelyn Finch applied the Blueprint"},
        ],
    },
    banking: {
        persona: {name: "Naledi Mokoena", organization: "Meridian Trust Bank", organizationShortName: "MTB"},
        exchanges: [
            {code: "LN-2091", title: "Commercial Facility Assessment", summary: "Prepare the application for committee.", updated: "Today"},
            {code: "KYC-0874", title: "Business KYC Refresh", summary: "Update ownership and identity records.", updated: "Yesterday"},
        ],
        documents: [
            {title: "Credit Risk Assessment"},
            {title: "Audited Financials"},
        ],
        previewSrc: "/demo-previews/banks-lending-institutions.svg",
        businessFields: [
            {label: "Borrower", value: "Kessler Manufacturing"},
            {label: "Facility amount", value: "R 2,850,000"},
            {label: "Term", value: "60 months"},
            {label: "Risk rating", value: "Moderate-low"},
        ],
        informationRequests: [
            {label: "Ownership structure", respondent: "Kessler Manufacturing", outcome: "Satisfied"},
            {label: "Bank statements", respondent: "Kessler Manufacturing", outcome: "Satisfied with exception"},
            {label: "Collateral valuation", respondent: "Appointed valuer", outcome: "Satisfied"},
        ],
        workflowSteps: [
            {kind: "intake", title: "Intake verified", detail: "All borrower evidence is in"},
            {kind: "condition", title: "Condition matched", detail: "Facility limit rule matched"},
            {kind: "decision", title: "Credit committee decision", detail: "Each outcome takes its own path"},
            {kind: "webhook", title: "Core Banking webhook", detail: "Sends the outcome and verified fields"},
        ],
        auditEntries: [
            {time: "11:42", title: "Webhook delivered (200 OK)", detail: "Core Banking received the outcome"},
            {time: "11:41", title: "Decision recorded", detail: "Credit committee decided on LN-2091"},
            {time: "11:26", title: "Evidence reviewed", detail: "3 items decided, 1 with an exception"},
            {time: "09:05", title: "Exchange started", detail: "Naledi Mokoena applied the Blueprint"},
        ],
    },
} satisfies Partial<Record<StoryProfileSlug, WorkspaceDemoData>>;
