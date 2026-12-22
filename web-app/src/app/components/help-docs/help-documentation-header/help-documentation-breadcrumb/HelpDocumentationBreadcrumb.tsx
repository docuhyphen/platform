import React from "react";
import {Link, Text} from "@fluentui/react-components";
import type {HelpArticle} from "../../model/helpDocModels";
import {useHelpDocumentationBreadcrumbStyles} from "./HelpDocumentationBreadcrumbStyles.tsx";

type HelpDocumentationBreadcrumbProps = {
    article: HelpArticle;
    showArticleTitle: boolean;
    onSectionSelect: (sectionId: string) => void;
};

const HelpDocumentationBreadcrumb: React.FC<HelpDocumentationBreadcrumbProps> = (
    {
        article,
        showArticleTitle,
        onSectionSelect,
    }) =>
{
    const styles = useHelpDocumentationBreadcrumbStyles();

    return (
        <nav id="help-documentation-breadcrumb"
             aria-label="Help location"
             className={styles.breadcrumbRow}>
            <Link id="help-documentation-breadcrumb-root"
                  as="button"
                  className={styles.crumbLink}
                  onClick={() => onSectionSelect("")}>
                Help
            </Link>
            <Text id="help-documentation-breadcrumb-separator-1"
                  aria-hidden
                  className={styles.crumbSeparator}>/</Text>
            <Link id="help-documentation-breadcrumb-section"
                  as="button"
                  className={styles.crumbLink}
                  onClick={() => onSectionSelect(article.sectionId)}>
                {article.sectionTitle}
            </Link>
            {showArticleTitle && (
                <>
                    <Text id="help-documentation-breadcrumb-separator-2"
                          aria-hidden
                          className={styles.crumbSeparator}>/</Text>
                    <Text id="help-documentation-breadcrumb-article"
                          size={200}
                          aria-current="page">{article.title}</Text>
                </>
            )}
        </nav>
    );
};

export default HelpDocumentationBreadcrumb;
