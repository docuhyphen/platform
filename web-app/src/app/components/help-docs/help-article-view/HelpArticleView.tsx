import React, {useEffect, useRef} from "react";
import type {HelpArticleLinkContextValue, HelpViewer} from "../model/helpDocModels";
import type {HelpDocumentationNavigation} from "../useHelpDocumentationNavigation.ts";
import {useHelpArticleViewStyles} from "./HelpArticleViewStyles.tsx";
import {HelpArticleLinkContext} from "./helpArticleLinkContext.ts";
import HelpArticleBadges from "./help-article-badges/HelpArticleBadges.tsx";
import HelpArticleBlock from "./help-article-block/HelpArticleBlock.tsx";
import HelpArticleFooter from "./help-article-footer/HelpArticleFooter.tsx";

type HelpArticleViewProps = {
    navigation: HelpDocumentationNavigation;
    viewer: HelpViewer;
};

const HelpArticleView: React.FC<HelpArticleViewProps> = ({navigation, viewer}) =>
{
    const styles = useHelpArticleViewStyles();
    const contentRef = useRef<HTMLDivElement | null>(null);
    const {activeArticle, isArticleVisible, navigateTo} = navigation;
    const articleId = activeArticle?.id;
    const linkContext: HelpArticleLinkContextValue = {
        isPublic: viewer.isPublic,
        isArticleVisible,
        onNavigate: navigateTo,
    };

    useEffect(() =>
    {
        if (contentRef.current) contentRef.current.scrollTop = 0;
    }, [articleId]);

    if (!activeArticle) return null;

    return (
        <HelpArticleLinkContext.Provider value={linkContext}>
            <div id="help-article-view"
                 ref={contentRef}
                 className={styles.content}>
                <HelpArticleBadges article={activeArticle}
                                   isPublic={viewer.isPublic}/>
                {activeArticle.blocks.map((block, index) => (
                    <HelpArticleBlock id={`help-${activeArticle.id}-block-${index}`}
                                      key={`${activeArticle.id}-block-${index}`}
                                      block={block}/>
                ))}
                <HelpArticleFooter navigation={navigation}/>
            </div>
        </HelpArticleLinkContext.Provider>
    );
};

export default HelpArticleView;
