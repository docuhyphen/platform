import React from "react";
import {Button, mergeClasses} from "@fluentui/react-components";
import {ChevronLeftRegular, ChevronRightRegular} from "@fluentui/react-icons";
import type {HelpDocumentationNavigation} from "../../useHelpDocumentationNavigation.ts";
import {useHelpArticleFooterStyles} from "./HelpArticleFooterStyles.tsx";
import HelpArticleLink from "../HelpArticleLink.tsx";

type HelpArticleFooterProps = {
    navigation: HelpDocumentationNavigation;
};

const HelpArticleFooter: React.FC<HelpArticleFooterProps> = ({navigation}) =>
{
    const styles = useHelpArticleFooterStyles();
    const {related, previousArticle, nextArticle, navigateTo} = navigation;

    return (
        <footer id="help-article-footer"
                className={styles.footer}>
            {related.length > 0 && (
                <>
                    <h3 id="help-article-related-heading"
                        className={styles.heading}>Related articles</h3>
                    <ul id="help-article-related-list"
                        className={styles.relatedList}>
                        {related.map((article) => (
                            <li id={`help-article-related-${article.id}`}
                                key={article.id}
                                className={styles.listItem}>
                                <HelpArticleLink id={`help-article-related-link-${article.id}`}
                                                 articleId={article.id}>
                                    {article.title}
                                </HelpArticleLink>
                            </li>
                        ))}
                    </ul>
                </>
            )}
            <nav id="help-article-pager"
                 aria-label="Previous and next articles"
                 className={styles.pager}>
                {previousArticle && (
                    <Button id="help-article-previous-btn"
                            appearance="subtle"
                            shape="circular"
                            icon={<ChevronLeftRegular/>}
                            onClick={() => navigateTo(previousArticle.id)}>
                        <span id="help-article-previous-text"
                              className={styles.pagerText}>
                            <span id="help-article-previous-caption"
                                  className={styles.pagerCaption}>Previous</span>
                            <span id="help-article-previous-title">{previousArticle.title}</span>
                        </span>
                    </Button>
                )}
                {nextArticle && (
                    <Button id="help-article-next-btn"
                            appearance="subtle"
                            shape="circular"
                            icon={<ChevronRightRegular/>}
                            iconPosition="after"
                            className={styles.pagerNext}
                            onClick={() => navigateTo(nextArticle.id)}>
                        <span id="help-article-next-text"
                              className={mergeClasses(styles.pagerText, styles.pagerTextNext)}>
                            <span id="help-article-next-caption"
                                  className={styles.pagerCaption}>Next</span>
                            <span id="help-article-next-title">{nextArticle.title}</span>
                        </span>
                    </Button>
                )}
            </nav>
        </footer>
    );
};

export default HelpArticleFooter;
