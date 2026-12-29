import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const singleSignOnArticle: HelpArticleDefinition = {
    id: "idp-setup-guide",
    title: "Single sign-on setup",
    summary: "Prepare Microsoft Entra ID or Google for your organization, and what members notice when they sign in.",
    keywords: ["sso", "single sign-on", "identity provider", "idp", "entra", "azure", "microsoft", "google", "oauth", "login", "sign in"],
    audiences: ["organization-admin"],
    plans: ["Business"],
    related: ["session-policy", "linked-accounts", "organization-administration-overview"],
    blocks: [
        {
            kind: "paragraph",
            text: "Single sign-on lets members sign in to DocuHyphen with your Microsoft Entra ID or Google accounts instead of a separate password. This article covers what to prepare at the provider and what changes for your members.",
        },
        {kind: "heading", text: "Before you begin"},
        {
            kind: "list",
            items: [
                "You need admin access to your identity provider.",
                "Decide which email domains your organization owns and can sign in this way, and make sure you can add a DNS TXT record to each.",
                "Collect the redirect addresses DocuHyphen needs you to allow at the provider.",
                "Decide who owns rollout and testing.",
            ],
        },
        {kind: "heading", text: "Microsoft Entra ID"},
        {
            kind: "steps",
            items: [
                "Create or choose an app registration in Entra ID.",
                "Add the DocuHyphen redirect addresses as web redirects.",
                "Note the client ID and your directory (tenant) ID.",
                "Create a client secret and store it in your secret manager.",
                "Include the claims for email, given name, family name, and the account's object ID, and the optional email claim that confirms domain ownership.",
                "Grant the scopes `openid`, `profile`, and `email`.",
                "Use your own directory ID as the tenant. Shared values such as `common`, `organizations`, and `consumers` are not accepted.",
            ],
        },
        {kind: "heading", text: "Google"},
        {
            kind: "steps",
            items: [
                "Create or choose a Google Cloud project and set up the OAuth consent screen for your organization.",
                "Create web OAuth credentials and add the DocuHyphen redirect addresses.",
                "Note the client ID and client secret.",
                "Grant the scopes `openid`, `profile`, and `email`.",
                "Restrict sign-in to your domains if you need to.",
            ],
        },
        {
            kind: "note",
            text: "Connecting a provider, verifying a domain, and turning off email and password sign-in are not done from a screen in DocuHyphen. Prepare the provider with these steps and share the values with whoever connects it for your organization. Connected providers appear under **Settings** > **Organization** > **Administration** > **Security**.",
        },
        {kind: "heading", text: "What members notice"},
        {
            kind: "list",
            items: [
                "The sign-in page offers Google and Microsoft, or the member can enter an email address to continue with email and password.",
                "A member whose email uses a verified organization domain is sent to your provider.",
                "Members who belong to more than one organization choose their workspace from the account menu after signing in.",
                "A provider can create a new DocuHyphen account only when it confirms the member's email address. Otherwise the person signs up first and links the provider in [Linked accounts](linked-accounts).",
                "A member of your organization who already has an account is linked the first time they sign in with your provider, if the connection is limited to your own tenant or Workspace domain, the provider confirms their email address, and they have not connected a provider before.",
                "Otherwise they sign in the way they usually do and link your provider in [Linked accounts](linked-accounts). Do this before email and password is turned off.",
                "When your organization turns off email and password for a domain, everyone with an email address on that domain can sign in only through your provider. [Add](people-and-groups) anyone who is not yet a member, because their account is not linked automatically.",
            ],
        },
        {kind: "heading", text: "Troubleshooting"},
        {
            kind: "list",
            items: [
                "A redirect address at the provider does not match the one DocuHyphen uses.",
                "A required scope was not granted.",
                "The tenant or project values are wrong, or the tenant is a shared multi-directory value.",
                "Entra ID is not sending the email claim that confirms domain ownership.",
                "The member's email domain is not verified for your organization.",
            ],
        },
        {
            kind: "paragraph",
            text: "To control how long members stay signed in, see [Session policy](session-policy).",
        },
        {kind: "heading", text: "Verified domains"},
        {
            kind: "paragraph",
            text: "Members are sent to your provider only when their email address uses a domain your organization has verified. A domain is verified with a DNS TXT record that you add at your DNS provider. Your organization's contact email does not prove that it owns a domain.",
        },
    ],
};
