import {ArchiveSettings24Regular, CloudArrowUp24Regular, LockClosed24Regular, Server24Regular} from "@fluentui/react-icons";
import type {QuestionItem} from "../../model/pageSectionModels.ts";
import type {SecurityFoundationItem} from "../../model/securityModels.ts";

export const securityFoundation: readonly SecurityFoundationItem[] = [
    {
        id: "encryption",
        icon: LockClosed24Regular,
        title: "Encrypted",
        text: "In transit and in storage.",
    },
    {
        id: "private-storage",
        icon: Server24Regular,
        title: "Private storage",
        text: "Documents are not publicly accessible.",
    },
    {
        id: "backups",
        icon: CloudArrowUp24Regular,
        title: "Backed up",
        text: "Automatic database backups.",
    },
    {
        id: "audit-archive",
        icon: ArchiveSettings24Regular,
        title: "Locked audit archive",
        text: "Archived records are write-protected.",
    },
];

export const securityQuestions: readonly QuestionItem[] = [
    {
        id: "guests",
        question: "How do people without an account get in?",
        answer: "They open the emailed link and enter a one-time code. Their access lasts between 1 and 30 days, and you choose how long. You can also require the recipient to sign in with an account.",
    },
    {
        id: "downloads",
        question: "Can I stop people downloading documents?",
        answer: "Yes. Viewers can read but not download. On Personal and Business you can also add a watermark to previews and stop people sharing the Exchange further.",
    },
    {
        id: "sign-in",
        question: "How does sign-in work?",
        answer: "Email and password sign-in takes a second check: an emailed code or an authenticator app. Business can connect Microsoft Entra ID or Google, and set how long sessions last.",
    },
    {
        id: "audit",
        question: "Can we hand the record to an auditor?",
        answer: "Yes, on Business. Export events as a signed bundle with a verifier, so an auditor can confirm that nothing was changed.",
    },
];
