export type LegalSection = {
    heading: string;
    paragraphs: readonly string[];
};

export type LegalDocument = {
    title: string;
    pageId: string;
    summary: string;
    sections: readonly LegalSection[];
};

export type LegalDocumentPageProps = {
    document: LegalDocument;
};
