import type {HelpArticleDefinition} from "../../model/helpDocModels";

export const requestEvidenceArticle: HelpArticleDefinition = {
    id: "request-evidence",
    title: "Providing files",
    summary: "Upload, replace, and withdraw the files a request asks for, and understand the status each document shows.",
    keywords: ["upload", "file", "document", "evidence", "attachment", "size limit", "malware", "password protected", "preview", "download"],
    audiences: ["everyone", "respondent"],
    group: "Responding",
    related: ["request-submission", "request-submission-confirmations", "request-access"],
    blocks: [
        {
            kind: "paragraph",
            text: "Some items in a request ask for files instead of a typed answer. Each of these items shows its files, the checks on them, and what is still needed. File sizes are shown in KiB, MiB, and GiB.",
        },
        {kind: "heading", text: "Provide, replace, and withdraw files"},
        {
            kind: "list",
            items: [
                "Select **Upload file** to add one file. Each upload is its own item, so one request item can hold several files.",
                "Select **Replace** on a file to add a corrected version. Earlier versions stay on record.",
                "If the request asks for details such as the issuer, dates, or the period the file covers, **File details** opens when you choose a file. Fill in what the file states. Required details are marked.",
                "Select **Withdraw** and give a reason when a file should no longer count. The file stays on record but is no longer used.",
            ],
        },
        {
            kind: "paragraph",
            text: "A file belongs to the person or party that provided it. Anyone acting for that party, such as a member of its group, can replace or withdraw it. Another party on the same item adds its own files instead. The same file cannot be provided twice for one item.",
        },
        {
            kind: "paragraph",
            text: "A progress bar shows how much of a file has been sent. If an upload does not finish, the file and its details stay on the page. Select **Retry** to send it again or **Discard** to drop it.",
        },
        {
            kind: "note",
            text: "Once the part of the request holding an item is submitted, files cannot be added, replaced, or withdrawn until that submission is withdrawn. The same applies while the request is closed or paused.",
        },
        {kind: "heading", text: "Checks on every file"},
        {
            kind: "paragraph",
            text: "Every file is checked to make sure it is really the type it claims to be and that it can be read. A password-protected or unreadable file is kept but never counts toward what the request needs. Encrypted files that cannot be checked are refused.",
        },
        {
            kind: "paragraph",
            text: "The workspace tells you whether files are scanned for malware. When scanning is on, a file counts only after it passes and shows **Awaiting checks** until then. A file where malware is found cannot be opened by anyone. Withdraw it and provide a clean copy.",
        },
        {kind: "heading", text: "What an item accepts"},
        {
            kind: "paragraph",
            text: "The template decides how many files are needed, which file types are accepted, size and page limits, and which details a file must state. A file that can never be accepted, such as the wrong type, is refused when you upload it. By default a file can be up to 25 MiB when you are signed in and 10 MiB through an access link. A request also has an overall limit on files and total size, and withdrawn files still count toward it.",
        },
        {kind: "heading", text: "File status"},
        {
            kind: "table",
            columns: ["Status", "Meaning"],
            rows: [
                ["**No files provided**", "Nothing has been uploaded yet."],
                ["**Awaiting checks**", "A file is still being checked or scanned."],
                ["**More files needed**", "The files are acceptable, but there are too few."],
                ["**Needs attention**", "A file does not meet the requirements. Each file lists why."],
                ["**Ready for review**", "A reviewer can accept these files even though a detail is missing."],
                ["**Complete**", "Every current file is accepted and enough are provided."],
                ["**Waived**", "The requester waived this item."],
                ["**Waiver requested**", "A waiver is waiting for approval."],
            ],
        },
        {kind: "heading", text: "Preview and download"},
        {
            kind: "paragraph",
            text: "Select **Preview** to view a PDF or image in a new tab, or **Download** to save any file. If your browser blocks the new tab, allow pop-ups for this site or use **Download**. With an access link, you may be asked to verify again first. When malware scanning is on, a file is released only after it passes, except to the person who uploaded it.",
        },
        {kind: "heading", text: "Supporting evidence"},
        {
            kind: "paragraph",
            text: "A template can link an answer to a document that supports it. When it does, the answer names its supporting document, and the document names the answers it supports.",
        },
        {
            kind: "paragraph",
            text: "If the page says upload is not available, you cannot add files right now. Files already provided can still be viewed.",
        },
    ],
};
