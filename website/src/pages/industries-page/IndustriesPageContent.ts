import type {IndustriesContent, IndustryPageSlug} from "../../model/industryModels.ts";

export const industries: Readonly<Record<IndustryPageSlug, IndustriesContent>> = {
    "real-estate": {
        name: "Real Estate & Property Management",
        headline: "Move every transfer from offer to settlement in one place.",
        blurb: "A property transfer crosses buyers, sellers, conveyancers, and funders, each with their own system. DocuHyphen keeps the compliance pack, every decision, and the settlement trigger in one controlled Exchange.",
        useCases: [
            {title: "Buyer verification", body: "Request identity, address, and source-of-funds evidence as structured items, each with a named respondent."},
            {title: "Lease onboarding", body: "Collect signed leases, deposit proofs, and references in one tracked Exchange per tenant."},
            {title: "Handover to conveyancers", body: "Give outside parties access to exactly the documents they need, then tell the transfer system what was decided."},
        ],
        benefits: [
            "One pack shared by every outside party",
            "Decisions that wait until the evidence is complete",
            "Webhooks that update trust and transfer systems",
        ],
    },
    legal: {
        name: "Law Firms & Legal Practices",
        headline: "Take every matter from first evidence to final decision.",
        blurb: "Matter evidence arrives from clients, experts, and outside counsel who do not share your practice system. DocuHyphen gathers it in one Exchange, puts it in front of counsel, and tells practice management what was decided.",
        useCases: [
            {title: "Client matter intake", body: "Collect contracts, affidavits, and discovery material with access limited by role."},
            {title: "Outside counsel review", body: "Bring external counsel into the Exchange, then revoke access when their part is finished."},
            {title: "Evidence review", body: "Route the bundle through expert review to the lead partner, who can file it, question it, or send it back."},
        ],
        benefits: [
            "Access you can revoke per matter",
            "Review steps that cannot be skipped",
            "An ordered record of every decision and document",
        ],
    },
    healthcare: {
        name: "Healthcare & Medical Practices",
        headline: "Carry each referral from records to authorization.",
        blurb: "Referrals and claims stall between practices, specialists, and funders. DocuHyphen requests the records and consent, runs the clinical review, and passes the authorization to the next system from one Exchange.",
        useCases: [
            {title: "Patient intake", body: "Collect consent forms and identity records before the first visit."},
            {title: "Specialist referrals", body: "Share imaging and reports between practitioners with every handoff recorded."},
            {title: "Claim decisions", body: "Assemble the claim evidence, decide on it, and send the claims system the outcome with verified details."},
        ],
        benefits: [
            "Clinical records limited to the right roles",
            "Views and downloads recorded in the audit history",
            "Clear status for staff, specialists, and funders",
        ],
    },
    accounting: {
        name: "Accounting & Audit Firms",
        headline: "Run each engagement from first request to final opinion.",
        blurb: "Fieldwork depends on client evidence that lives in systems you do not control. DocuHyphen turns the request list into tracked items, routes the review, and closes the milestone from one Exchange per engagement.",
        useCases: [
            {title: "Client evidence requests", body: "Send one structured request per client and see what is still outstanding."},
            {title: "Fieldwork review", body: "Verify each item, record the decision, and return what needs correcting."},
            {title: "Partner review", body: "Resolve each review point, record the conclusion, and update your engagement system automatically."},
        ],
        benefits: [
            "One organized Exchange per engagement",
            "Outstanding items visible to client and team",
            "A review history that is ready for inspection",
        ],
    },
    banking: {
        name: "Banks & Lending Institutions",
        headline: "Take every application from evidence to disbursement.",
        blurb: "Core banking holds the account, but the evidence and the decision happen outside it. DocuHyphen collects borrower documents, brings committee to a decision, and passes the outcome to core banking.",
        useCases: [
            {title: "Loan applications", body: "Borrowers provide income, identity, and bank records against a structured request."},
            {title: "Periodic customer reviews", body: "Reuse a Blueprint to request updated evidence and record the outcome."},
            {title: "Credit committee decisions", body: "Send complete applications to the right people and record what they decide, conditions included."},
        ],
        benefits: [
            "Applications that reach committee complete",
            "Role-based access for branches and borrowers",
            "Webhooks that pass each outcome to core banking",
        ],
    },
};
