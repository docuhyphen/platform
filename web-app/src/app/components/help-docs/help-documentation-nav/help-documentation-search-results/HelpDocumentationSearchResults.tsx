import React from "react";
import {Button, mergeClasses, Text} from "@fluentui/react-components";
import type {HelpSearchResult} from "../../model/helpDocModels";
import {useHelpDocumentationSearchResultsStyles} from "./HelpDocumentationSearchResultsStyles.tsx";

type HelpDocumentationSearchResultsProps = {
    results: HelpSearchResult[];
    activeArticleId: string;
    onSelectArticle: (articleId: string) => void;
};

const HelpDocumentationSearchResults: React.FC<HelpDocumentationSearchResultsProps> = (
    {
        results,
        activeArticleId,
        onSelectArticle,
    }) =>
{
    const styles = useHelpDocumentationSearchResultsStyles();

    if (results.length === 0)
    {
        return (
            <Text id="help-search-no-results"
                  role="status"
                  className={styles.searchNoResults}>No articles found</Text>
        );
    }

    return (
        <div id="help-search-results"
             role="list"
             aria-label="Search results"
             className={styles.navArticleList}>
            {results.map(({article, snippet}) => (
                <div id={`help-search-result-${article.id}`}
                     key={article.id}
                     role="listitem">
                    <Button id={`help-search-result-button-${article.id}`}
                            appearance="subtle"
                            shape="circular"
                            className={mergeClasses(
                                styles.navArticleItem,
                                styles.searchResultItem,
                                article.id === activeArticleId && styles.navArticleItemActive,
                            )}
                            onClick={() => onSelectArticle(article.id)}>
                        <span id={`help-search-result-title-${article.id}`}
                              className={styles.searchResultTitle}>{article.title}</span>
                        <span id={`help-search-result-section-${article.id}`}
                              className={styles.searchResultSection}>{article.sectionTitle}</span>
                        <span id={`help-search-result-snippet-${article.id}`}
                              className={styles.searchResultSnippet}>{snippet}</span>
                    </Button>
                </div>
            ))}
        </div>
    );
};

export default HelpDocumentationSearchResults;
