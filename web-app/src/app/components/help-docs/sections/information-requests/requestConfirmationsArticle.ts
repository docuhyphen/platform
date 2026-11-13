import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestConfirmationsArticle: HelpArticleDefinition = {
    id: "request-submission-confirmations",
    title: "Confirmations, parts, and amendments",
    summary: "Confirm or refuse a response, submit a request in parts, handle changes to a request, and answer a follow-up.",
    keywords: ["confirm", "attest", "refuse", "exception", "signature reference", "withdraw", "parts", "amendment", "follow-up", "supplement"],
    audiences: ["everyone", "respondent"],
    group: "Responding",
    related: ["request-submission", "request-evidence", "request-access"],
    blocks: [
        {kind: "heading", text: "Confirmations"},
        {
            kind: "paragraph",
            text: "Some requests ask one or more people to confirm the response before it is submitted. The template decides who must confirm, whether they confirm in order, and how long a confirmation stays valid. Each confirmation card states its rules and waits for unsaved work to finish.",
        },
        {
            kind: "list",
            items: [
                "Select **Confirm** to give your confirmation. When roles confirm in order, it waits until the earlier roles have confirmed, and the card names who it is waiting for.",
                "Select **Refuse to confirm** and give a reason to decline. A refusal blocks the submission until that person confirms instead.",
                "If you take part in more than one way, for example in two roles or through a group, choose the one you are confirming for under **Confirm as**.",
                "Where the template allows an exception, select **Record an exception**, choose it, enter a reason, and select **Record exception**. Select **Change exception** to replace it later.",
            ],
        },
        {
            kind: "paragraph",
            text: "A confirmation applies to the exact content it was given for. If an answer or file changes afterward, the confirmations are given again.",
        },
        {
            kind: "note",
            text: "A signature reference records a signature made somewhere else. It is not an electronic signature made in DocuHyphen. Some confirmations also need a stronger sign-in than an access link provides; if so, sign in with your account.",
        },
        {kind: "heading", text: "Submitting in parts"},
        {
            kind: "paragraph",
            text: "A template can have you submit the whole request at once or in parts, and can require the parts in order. Choose the part in **Part to submit**.",
        },
        {
            kind: "paragraph",
            text: "Once a part is submitted, its answers, files, and confirmations are read-only. The other parts stay open. To change a submitted part, select **Withdraw** on its submission and confirm. This is available only until a reviewer is assigned to it, and not for a submission that answered a correction or one that a later submission replaced. When parts are submitted in order, withdraw the later parts first.",
        },
        {
            kind: "paragraph",
            text: "If the template needs no reviewer, the request is complete once the last part is submitted. Otherwise each submission waits for review.",
        },
        {kind: "heading", text: "When a request is updated"},
        {
            kind: "paragraph",
            text: "If the requester updates a request after you started, **What changed in this request** lists each change: newly requested, no longer requested, reworded, or changed.",
        },
        {
            kind: "list",
            items: [
                "A reworded item keeps your answer.",
                "A changed item keeps your answer too, but asks you to confirm it again. Change the answer, or select **Keep this answer** to keep it as it is, before you submit.",
                "A higher minimum number of entries in a repeated section adds the missing entries for you.",
            ],
        },
        {
            kind: "paragraph",
            text: "Anything you already submitted stays as it was submitted.",
        },
        {kind: "heading", text: "Answering a follow-up request"},
        {
            kind: "paragraph",
            text: "A follow-up asks for more information after an earlier submission. It opens as a new request on the same Exchange. **From your previous submission** shows your earlier answers for reference. Nothing is copied for you: save an answer to use it again. Files and confirmations are always provided again.",
        },
    ],
};
