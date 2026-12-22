import React from "react";
import {Button, mergeClasses, Text} from "@fluentui/react-components";
import type {HelpArticleDefinition, HelpSectionDefinition} from "../../model/helpDocModels";
import {useHelpDocumentationNavSectionStyles} from "./HelpDocumentationNavSectionStyles.tsx";

type HelpDocumentationNavSectionProps = {
    section: HelpSectionDefinition;
    activeArticleId: string;
    onSelectArticle: (articleId: string) => void;
};

const startsGroup = (articles: HelpArticleDefinition[], index: number): boolean =>
    !!articles[index].group && articles[index].group !== articles[index - 1]?.group;

const HelpDocumentationNavSection: React.FC<HelpDocumentationNavSectionProps> = (
    {
        section,
        activeArticleId,
        onSelectArticle,
    }) =>
{
    const styles = useHelpDocumentationNavSectionStyles();

    return (
        <div id={`help-nav-section-${section.id}`}
             className={styles.navArticleList}>
            {section.articles.map((article, index) => (
                <React.Fragment key={article.id}>
                    {startsGroup(section.articles, index) && (
                        <Text id={`help-nav-group-${section.id}-${index}`}
                              className={styles.navGroupHeading}>
                            {article.group}
                        </Text>
                    )}
                    <Button id={`help-nav-article-${article.id}`}
                            appearance="subtle"
                            shape="circular"
                            aria-current={article.id === activeArticleId ? "page" : undefined}
                            className={mergeClasses(
                                styles.navArticleItem,
                                article.id === activeArticleId && styles.navArticleItemActive,
                            )}
                            onClick={() => onSelectArticle(article.id)}>
                        {article.title}
                    </Button>
                </React.Fragment>
            ))}
        </div>
    );
};

export default HelpDocumentationNavSection;
