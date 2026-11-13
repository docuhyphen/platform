import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const profileSettingsArticle: HelpArticleDefinition = {
    id: "profile-settings",
    title: "Profile and sign-in security",
    summary: "Update your name, picture, and contact details, set up multi-factor authentication, and control sign-in alerts.",
    keywords: ["profile", "avatar", "photo", "password", "MFA", "two-factor", "authenticator", "email", "phone", "account", "security"],
    audiences: ["everyone"],
    related: ["linked-accounts", "device-sessions", "notification-preferences", "workspaces"],
    blocks: [
        {
            kind: "paragraph",
            text: "Your profile holds the details other people see and the settings that protect your account. Open **Settings** > **Personal** > **Profile**. The other pages in **Personal** are covered in these articles:",
        },
        {
            kind: "list",
            items: [
                "[Linked accounts](linked-accounts): sign in with an account from another provider.",
                "[Device sessions](device-sessions): see where you are signed in and sign out.",
                "[Notifications and preferences](notification-preferences): choose how you hear about activity.",
                "[Personal groups](personal-groups): name sets of people you work with often.",
                "[Billing and trials](billing): see your plan and request a trial.",
            ],
        },
        {kind: "heading", text: "Update your name"},
        {
            kind: "steps",
            items: [
                "In the profile summary, select **Edit profile** beside your name.",
                "Change **Your first name** and **Your last name**.",
                "Select **Update**.",
            ],
        },
        {kind: "heading", text: "Change your profile picture"},
        {
            kind: "steps",
            items: [
                "Select **Edit profile picture** on your picture.",
                "Select **Choose photo** and pick a PNG, JPG, WEBP, or GIF image up to 5 MB.",
                "Select **Upload**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Select **Remove photo** to go back to your initials. Your picture appears beside your name across the app.",
        },
        {kind: "heading", text: "Update contact details"},
        {
            kind: "list",
            items: [
                "Select **Edit email** beside your email address to change it.",
                "Select **Add phone number** to add a phone number, or **Edit phone number** to change it.",
            ],
        },
        {kind: "heading", text: "Set up multi-factor authentication"},
        {
            kind: "paragraph",
            text: "Multi-factor authentication asks for a code each time you sign in. Email verification is the default. You can switch to an authenticator app.",
        },
        {
            kind: "steps",
            items: [
                "In **Security**, under **Multi-factor authentication**, select **Configure MFA**.",
                "Choose **Google Authenticator** or **Microsoft Authenticator**.",
                "Scan the QR code with the app and enter its **Authenticator code**.",
                "Select **Verify and enable**.",
            ],
        },
        {
            kind: "paragraph",
            text: "Turn on **Allow email as a fallback when my authenticator app is unavailable** if you want to be able to choose **Use another method** at sign-in and receive an email code instead. To stop using an authenticator app, open **Configure MFA** again and select **Switch to email MFA**.",
        },
        {kind: "heading", text: "Password"},
        {
            kind: "paragraph",
            text: "To reset your password, sign out and use **Recover Account** on the sign-in screen. **Change password** in **Security** explains the same steps.",
        },
        {kind: "heading", text: "Sign-in alerts"},
        {
            kind: "paragraph",
            text: "Turn on **Email me every time I sign in** under **Sign-in notifications** to get an email whenever your account is accessed. The **Security** area below it lists your recent sign-ins and other security activity.",
        },
    ],
};
