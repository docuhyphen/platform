import type {StoryProfileSlug} from "../../model/storyProfileModels.ts";
import type {WorkspaceDemoData} from "../../model/workspaceDemoModels.ts";

export const storyWorkspaceCatalogA = {
    general: {
        persona: {name: "Jordan Ellis", organization: "Brightwater Group", organizationShortName: "BWG"},
        exchanges: [
            {code: "ONB-0482", title: "Partner & Vendor Onboarding", summary: "Verify and activate a new supply partner.", updated: "Today"},
            {code: "AGR-0117", title: "Service Agreement Renewal", summary: "Review terms before the renewal date.", updated: "Yesterday"},
        ],
        documents: [
            {title: "Onboarding Summary"},
            {title: "Compliance Certificate"},
        ],
        previewSrc: "/demo-previews/partner-vendor-onboarding.svg",
        businessFields: [
            {label: "Partner", value: "Northfield Supply Co."},
            {label: "Category", value: "Logistics services"},
            {label: "Risk level", value: "Standard"},
            {label: "Start date", value: "1 August 2026"},
        ],
        informationRequests: [
            {label: "Company registration details", respondent: "Northfield Supply Co.", outcome: "Satisfied"},
            {label: "Insurance certificate", respondent: "Northfield Supply Co.", outcome: "Satisfied with exception"},
            {label: "Data handling questionnaire", respondent: "Northfield Supply Co.", outcome: "Satisfied"},
        ],
        workflowSteps: [
            {kind: "intake", title: "Intake verified", detail: "All partner evidence is in"},
            {kind: "condition", title: "Condition matched", detail: "Standard risk path selected"},
            {kind: "decision", title: "Operations decision", detail: "Each outcome takes its own path"},
            {kind: "webhook", title: "Connected system webhook", detail: "Sends the outcome and verified fields"},
        ],
        auditEntries: [
            {time: "11:42", title: "Webhook delivered (200 OK)", detail: "Connected system received the outcome"},
            {time: "11:41", title: "Decision recorded", detail: "Operations decided on ONB-0482"},
            {time: "11:26", title: "Evidence reviewed", detail: "3 items decided, 1 with an exception"},
            {time: "09:05", title: "Exchange started", detail: "Jordan Ellis applied the Blueprint"},
        ],
    },
    legal: {
        persona: {name: "Rowan Vance", organization: "Halbrook, Vance & Mercer LLP", organizationShortName: "HVM"},
        exchanges: [
            {code: "MAT-308", title: "Pre-Trial Evidence & Counsel Review", summary: "Prepare the evidence bundle for counsel.", updated: "Today"},
            {code: "MAT-296", title: "Commercial Contract Review", summary: "Agree the final schedules with the client.", updated: "Yesterday"},
        ],
        documents: [
            {title: "Case File Summary"},
            {title: "Signed Witness Statement"},
        ],
        previewSrc: "/demo-previews/law-firms-legal-practices.svg",
        businessFields: [
            {label: "Client", value: "Orion Facilities Group"},
            {label: "Matter type", value: "Commercial dispute"},
            {label: "Hearing date", value: "14 September 2026"},
            {label: "Evidence items", value: "7"},
        ],
        informationRequests: [
            {label: "Signed witness statement", respondent: "Orion Facilities Group", outcome: "Satisfied"},
            {label: "Notice of breach letter", respondent: "Orion Facilities Group", outcome: "Satisfied with exception"},
            {label: "Project correspondence", respondent: "Orion Facilities Group", outcome: "Satisfied"},
        ],
        workflowSteps: [
            {kind: "intake", title: "Intake verified", detail: "All exhibits are indexed"},
            {kind: "condition", title: "Condition matched", detail: "Expert evidence review complete"},
            {kind: "decision", title: "Lead partner decision", detail: "Each outcome takes its own path"},
            {kind: "webhook", title: "Practice Management webhook", detail: "Sends the outcome and verified fields"},
        ],
        auditEntries: [
            {time: "11:42", title: "Webhook delivered (200 OK)", detail: "Practice Management received the outcome"},
            {time: "11:41", title: "Decision recorded", detail: "Lead partner decided on MAT-308"},
            {time: "11:26", title: "Evidence reviewed", detail: "3 items decided, 1 with an exception"},
            {time: "09:05", title: "Exchange started", detail: "Rowan Vance applied the Blueprint"},
        ],
    },
    "real-estate": {
        persona: {name: "Maya Jacobs", organization: "Lattice Peak Property Partners", organizationShortName: "LPP"},
        exchanges: [
            {code: "PRP-114", title: "Property Transfer & Compliance Pack", summary: "Complete the pack for Harbor View Residences.", updated: "Today"},
            {code: "PRP-109", title: "Riverside Lease Renewal", summary: "Confirm the new lease terms.", updated: "Yesterday"},
        ],
        documents: [
            {title: "Property Investment Report"},
            {title: "Clearance Certificate"},
        ],
        previewSrc: "/demo-previews/real-estate-property-management.svg",
        businessFields: [
            {label: "Property", value: "Harbor View Residences"},
            {label: "Purchase price", value: "R 4,850,000"},
            {label: "Transfer type", value: "Sale"},
            {label: "Target date", value: "28 August 2026"},
        ],
        informationRequests: [
            {label: "Proof of identity", respondent: "Buyer", outcome: "Satisfied"},
            {label: "Rates clearance certificate", respondent: "Seller", outcome: "Satisfied with exception"},
            {label: "Funding confirmation", respondent: "Buyer", outcome: "Satisfied"},
        ],
        workflowSteps: [
            {kind: "intake", title: "Intake verified", detail: "All pack items are in"},
            {kind: "condition", title: "Condition matched", detail: "Clearances confirmed"},
            {kind: "decision", title: "Conveyancer decision", detail: "Each outcome takes its own path"},
            {kind: "webhook", title: "Trust & Transfer webhook", detail: "Sends the outcome and verified fields"},
        ],
        auditEntries: [
            {time: "11:42", title: "Webhook delivered (200 OK)", detail: "Trust & Transfer received the outcome"},
            {time: "11:41", title: "Decision recorded", detail: "Conveyancer decided on PRP-114"},
            {time: "11:26", title: "Evidence reviewed", detail: "3 items decided, 1 with an exception"},
            {time: "09:05", title: "Exchange started", detail: "Maya Jacobs applied the Blueprint"},
        ],
    },
} satisfies Partial<Record<StoryProfileSlug, WorkspaceDemoData>>;
