import React, {useEffect, useRef} from "react";
import {ArrowLeftRegular, ArrowRightRegular, DismissRegular, NavigationRegular} from "@fluentui/react-icons";
import type {HelpDocumentationNavigation} from "../useHelpDocumentationNavigation.ts";
import {useHelpDocumentationHeaderStyles} from "./HelpDocumentationHeaderStyles.tsx";
import HelpDocumentationBreadcrumb from "./help-documentation-breadcrumb/HelpDocumentationBreadcrumb.tsx";
import HelpHeaderButton from "./HelpHeaderButton.tsx";
import HelpCopyLinkButton from "./HelpCopyLinkButton.tsx";

type HelpDocumentationHeaderProps = {
    navigation: HelpDocumentationNavigation;
    isWide: boolean;
    canCopyLink: boolean;
    onClose: () => void;
};

const HelpDocumentationHeader: React.FC<HelpDocumentationHeaderProps> = (
    {
        navigation,
        isWide,
        canCopyLink,
        onClose,
    }) =>
{
    const styles = useHelpDocumentationHeaderStyles();
    const titleRef = useRef<HTMLHeadingElement | null>(null);
    const {activeArticle, showNav, canGoBack, canGoForward, goBack, goForward, toggleNav, showSection} = navigation;
    const showsContents = showNav && !isWide;
    const articleId = activeArticle?.id;

    useEffect(() =>
    {
        titleRef.current?.focus();
    }, [articleId]);

    if (!activeArticle) return null;

    return (
        <div id="help-documentation-header"
             className={styles.header}>
            <HelpDocumentationBreadcrumb article={activeArticle}
                                         showArticleTitle={!showsContents}
                                         onSectionSelect={showSection}/>
            <div id="help-documentation-header-title-row"
                 className={styles.titleRow}>
                <HelpHeaderButton id="help-back-btn"
                                  label="Back"
                                  icon={<ArrowLeftRegular/>}
                                  disabled={!canGoBack}
                                  onClick={goBack}/>
                <HelpHeaderButton id="help-forward-btn"
                                  label="Forward"
                                  icon={<ArrowRightRegular/>}
                                  disabled={!canGoForward}
                                  onClick={goForward}/>
                {!isWide && (
                    <HelpHeaderButton id="help-nav-toggle-btn"
                                      label="Contents"
                                      icon={<NavigationRegular/>}
                                      onClick={toggleNav}/>
                )}
                <h2 id="help-article-title"
                    ref={titleRef}
                    tabIndex={-1}
                    className={styles.title}>
                    {showsContents ? "Contents" : activeArticle.title}
                </h2>
                <div id="help-documentation-header-actions"
                     className={styles.headerActions}>
                    {canCopyLink && <HelpCopyLinkButton articleId={activeArticle.id}/>}
                    <HelpHeaderButton id="help-close-btn"
                                      label="Close"
                                      icon={<DismissRegular/>}
                                      onClick={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default HelpDocumentationHeader;
