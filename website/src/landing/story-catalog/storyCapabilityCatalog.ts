import type {CapabilityId, StoryProfileSlug} from "../../model/storyProfileModels.ts";

export const storyCapabilityCatalog: Readonly<Record<StoryProfileSlug, Readonly<Record<CapabilityId, string>>>> = {
    general: {
        "workflow-engine": "In partner onboarding, a higher-risk partner can take an extra review step while a standard one goes straight to operations. You set that rule once.",
        "api-webhooks": "When operations decides on a partner, your system receives the outcome with the partner name, category, and document references.",
        "information-requests": "Your new partner answers the questionnaire and uploads certificates in one place. You can see that five of six items are in and which one is late.",
        "blueprints-fields": "Your onboarding Blueprint already knows the certificates to ask for and the fields to capture. A new partner starts in a minute with the next number in sequence.",
        "access-governance": "Your partner sees the agreement and their own requests. Your internal risk notes and the discussion behind the decision stay with your team.",
        "audit-history": "Six months later you can show which certificate was accepted, who decided on the partner, and what they had in front of them.",
    },
    legal: {
        "workflow-engine": "When a matter includes expert evidence, your workflow can add a senior review before the bundle reaches the lead partner.",
        "api-webhooks": "When the lead partner decides, practice management receives the matter number, the outcome, and the bundle references.",
        "information-requests": "Your client uploads statements and answers intake questions from one link. Your team verifies each exhibit instead of piecing a list together.",
        "blueprints-fields": "Your pre-trial Blueprint sets the evidence index, court dates, and decision path, so each associate opens a matter the same way.",
        "access-governance": "External counsel can read the bundle without downloading it, and every page they open can carry a watermark.",
        "audit-history": "When a disclosure is questioned, you can show when each exhibit arrived, who opened it, and what was decided about it.",
    },
    "real-estate": {
        "workflow-engine": "When a sale involves a bonded property, your workflow can wait for the bank's clearance before it asks the conveyancer for a decision.",
        "api-webhooks": "When the conveyancer decides, your trust and transfer system receives the outcome, property reference, and settlement figures without retyping.",
        "information-requests": "The buyer and seller each get their own checklist. You can see that the buyer is done and the seller still owes a clearance certificate.",
        "blueprints-fields": "Your transfer Blueprint sets out the compliance pack and property fields, so agents never start from a blank page.",
        "access-governance": "Buyers see their own documents and the sale agreement. The seller's banking details stay out of view.",
        "audit-history": "If a transfer is queried, you can show who supplied each certificate and exactly when and why settlement went ahead.",
    },
    healthcare: {
        "workflow-engine": "An urgent referral can go to a clinical reviewer at once and escalate if nobody has responded by the deadline you set.",
        "api-webhooks": "When the reviewer decides, your practice and claims system receives the case reference and the outcome.",
        "information-requests": "The referring provider uploads results and the patient confirms consent. Your coordinator verifies each item without phoning around.",
        "blueprints-fields": "Your referral Blueprint asks for the right records for each specialty, so incomplete referrals are caught at the start.",
        "access-governance": "The receiving specialist sees clinical records. Billing sees only the claim details they need to do their work.",
        "audit-history": "You can show who viewed a record, what the reviewer decided, and when the outcome went out.",
    },
    accounting: {
        "workflow-engine": "When a balance passes your materiality threshold, the workflow can add a manager review before the file reaches the partner.",
        "api-webhooks": "When the partner decides the file is complete, working papers close and billing receives the engagement reference.",
        "information-requests": "Your client works through one request list. You can see which schedules are in, which were returned, and which are overdue.",
        "blueprints-fields": "Your audit Blueprint carries the request list and year-end fields forward, so this year begins where last year finished.",
        "access-governance": "Client staff see only the requests assigned to them. Review notes between your seniors and partners stay internal.",
        "audit-history": "At file review you can show who prepared each schedule, which points were raised, and how each was resolved.",
    },
    banking: {
        "workflow-engine": "Facilities above a limit can go to full committee while smaller ones need two decision makers. The amount on the application decides.",
        "api-webhooks": "When committee decides, core banking receives the outcome with the amount, term, conditions, and security references.",
        "information-requests": "The borrower supplies financials and ownership records from one link. Your analyst verifies each item before credit review.",
        "blueprints-fields": "Each lending product has its own Blueprint, with the KYC list, facility fields, and decision path already in place.",
        "access-governance": "The borrower sees their application. Credit papers and committee discussion stay inside the bank.",
        "audit-history": "For any facility you can show the evidence relied on, who decided, and the conditions they attached.",
    },
};
