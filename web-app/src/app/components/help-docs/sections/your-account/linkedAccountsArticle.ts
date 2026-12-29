import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const linkedAccountsArticle: HelpArticleDefinition = {
    id: "linked-accounts",
    title: "Linked accounts",
    summary: "Connect or disconnect the ways you can sign in: email and password, Microsoft, or Google.",
    keywords: ["sign in with Google", "sign in with Microsoft", "single sign-on", "unlink", "provider", "password", "login method"],
    audiences: ["everyone"],
    related: ["profile-settings", "device-sessions", "idp-setup-guide"],
    blocks: [
        {
            kind: "paragraph",
            text: "Linked accounts are the sign-in methods attached to your DocuHyphen account. Connect more than one so you can still sign in if you lose access to one of them. Open **Settings** > **Personal** > **Linked accounts**.",
        },
        {kind: "heading", text: "Connect a provider"},
        {
            kind: "steps",
            items: [
                "Find the card for **Email & Password**, **Microsoft**, or **Google**.",
                "Select **Link** on the provider you want to connect.",
                "Follow the provider's prompts. For **Email & Password**, you first confirm your current sign-in method, then set a password and select **Add password**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Choosing **Microsoft** or **Google** on the sign-in page usually does not link it to an account that already uses the same email address. Sign in the way you usually do, then link the provider here. If you are a member of an organization, its own single sign-on can link it for you the first time you use it. You can sign in with a connected provider when your organization's sign-in policy allows it.",
        },
        {kind: "heading", text: "Disconnect a provider"},
        {
            kind: "steps",
            items: [
                "Select **Unlink** on a connected provider.",
                "Confirm in the dialog by selecting **Unlink**.",
            ],
        },
        {
            kind: "list",
            items: [
                "You must keep at least one sign-in method. When only one is left, **Unlink** is turned off and the card says why.",
                "Because changing sign-in methods is sensitive, you may be asked to sign in again first.",
                "After you add a password, all your sessions are signed out and you continue to the sign-in page.",
            ],
        },
        {
            kind: "paragraph",
            text: "A password must contain an uppercase letter, a lowercase letter, a digit, and a special character.",
        },
    ],
};
