import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const keyConceptsArticle: HelpArticleDefinition = {
    id: "key-concepts",
    title: "Key concepts",
    summary: "A glossary of the words DocuHyphen uses, with a link to the article for each.",
    keywords: ["glossary", "terms", "definitions", "vocabulary", "what is", "meaning", "basics"],
    audiences: ["everyone"],
    related: ["help-starter-guide", "exchange-lifecycle", "workspaces", "plans-and-allowances"],
    blocks: [
        {
            kind: "paragraph",
            text: "These are the terms you will meet across DocuHyphen. Select a link in the second column to read more.",
        },
        {
            kind: "table",
            columns: ["Term", "Meaning"],
            rows: [
                ["Exchange", "A named set of documents that one person sends to one or more recipients. It moves from Pending to Active to Ended. See [Exchange lifecycle](exchange-lifecycle)."],
                ["Owner", "The person who started an Exchange. Owners decide who else has access. See [Managing access and permissions](manage-access)."],
                ["Recipient and primary recipient", "A recipient is a person an Exchange is sent to. The primary recipient is the one who accepts or rejects it. See [Responding to an Exchange](responding-to-an-exchange)."],
                ["Participant", "Someone else who takes part in an Exchange, for example a person added to review or comment. See [Managing access and permissions](manage-access)."],
                ["Role", "What a person can do on an Exchange or inside an organization, such as Owner, Editor, or Viewer. See [Managing access and permissions](manage-access) and [Roles and permissions](role-permission-matrix)."],
                ["Workspace", "Whether you are working as yourself or inside an organization you belong to. See [Personal and organization workspaces](workspaces)."],
                ["Requests tab", "The tab on the Exchanges screen that lists Exchange invitations you have received (Incoming) or sent (Outgoing). It is not where Information Requests live. See [Finding your Exchanges](finding-exchanges)."],
                ["Document", "A file in an Exchange. Documents can have several versions. See [Working with Exchange documents](exchange-document-cards)."],
                ["Notes and comments", "Text people attach to a document in an Exchange. See [Notes and comments](document-notes-and-comments)."],
                ["Blueprint", "A saved starting point for an Exchange, with its documents, participants, and settings. See [Blueprints overview](blueprint-overview)."],
                ["Document Library", "A place to keep standard documents and add them to Exchanges. See [Document Library](document-library-overview)."],
                ["Variables and sequences", "Values that fill in names, dates, and numbers for you. A sequence is a counter that gives each Exchange the next number. See [Variables and sequences overview](variables-overview)."],
                ["Fields and schemas", "Structured values you capture on an Exchange. A schema defines a set of fields. See [Fields and schemas](fields-overview) and [Using fields on an Exchange](using-exchange-fields)."],
                ["Information Request", "A structured set of questions and files that you ask someone to provide, then review. See [Information Requests overview](information-requests-overview)."],
                ["Template", "A reusable set of questions for Information Requests. See [Building a template](request-templates)."],
                ["Workflow", "Steps such as approvals and notifications that run when something happens on an Exchange or request. See [Workflow overview](workflow-overview)."],
                ["Communication", "A saved message that workflows and notifications can send. See [Communications overview](communications-overview)."],
                ["Trusted Organization", "A partner organization your organization has agreed to work with. See [Trusted Organizations](trusted-organizations-administration)."],
                ["Group", "A named set of people you can add to an Exchange together. See [Personal groups](personal-groups) and [People and groups](people-and-groups)."],
                ["Plan", "Free, Personal, or Business. Your plan decides which features you can use. See [Plans and allowances](plans-and-allowances)."],
            ],
        },
    ],
};
