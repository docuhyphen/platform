import {Text, Title1, Title3} from "@fluentui/react-components";
import type {LegalDocument} from "../../model/legalDocumentModels.ts";
import {LinkButton} from "../../shared/LinkButton.tsx";
import {PageShell} from "../../shared/page-shell/PageShell.tsx";
import {toElementId} from "../../shared/toElementId.ts";
import {useLegalDocumentPageStyles} from "./LegalDocumentPageStyles.tsx";

type LegalDocumentPageProps = {
    document: LegalDocument;
};

export function LegalDocumentPage({document}: LegalDocumentPageProps)
{
    const styles = useLegalDocumentPageStyles();

    return (
        <PageShell>
            <main
                id={document.pageId}
                className={styles.wrapper}
                aria-labelledby={`${document.pageId}-title`}
            >
                <header
                    id={`${document.pageId}-header`}
                    className={styles.header}
                >
                    <Title1
                        id={`${document.pageId}-title`}
                        as="h1"
                        className={styles.title}
                    >
                        {document.title}
                    </Title1>
                    <Text
                        id={`${document.pageId}-summary`}
                        size={500}
                        className={styles.summary}
                    >
                        {document.summary}
                    </Text>
                </header>
                <div
                    id={`${document.pageId}-content`}
                    className={styles.content}
                >
                    {document.sections.map((section) => {
                        const sectionId = `${document.pageId}-section-${toElementId(section.heading)}`;
                        return (
                            <section
                                id={sectionId}
                                className={styles.section}
                                key={section.heading}
                            >
                                <Title3
                                    id={`${sectionId}-title`}
                                    as="h2"
                                    className={styles.sectionTitle}
                                >
                                    {section.heading}
                                </Title3>
                                {section.paragraphs.map((paragraph, paragraphIndex) => (
                                    <Text
                                        id={`${sectionId}-paragraph-${paragraphIndex + 1}`}
                                        as="p"
                                        className={styles.paragraph}
                                        key={paragraph}
                                    >
                                        {paragraph}
                                    </Text>
                                ))}
                            </section>
                        );
                    })}
                </div>
                <div
                    id={`${document.pageId}-actions`}
                    className={styles.actions}
                >
                    <LinkButton
                        id={`${document.pageId}-home-button`}
                        to="/"
                        appearance="primary"
                    >
                        Back home
                    </LinkButton>
                    <LinkButton
                        id={`${document.pageId}-contact-button`}
                        to="/#home-contact-info"
                        appearance="secondary"
                    >
                        Contact DocuHyphen
                    </LinkButton>
                </div>
            </main>
        </PageShell>
    );
}
