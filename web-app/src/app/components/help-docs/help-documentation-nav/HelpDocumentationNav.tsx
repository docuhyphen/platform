import React, {useEffect, useRef} from "react";
import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    mergeClasses,
    SearchBox,
} from "@fluentui/react-components";
import type {HelpDocumentationNavigation} from "../useHelpDocumentationNavigation.ts";
import HelpDocumentationSearchResults from "./help-documentation-search-results/HelpDocumentationSearchResults.tsx";
import HelpDocumentationNavSection from "./help-documentation-nav-section/HelpDocumentationNavSection.tsx";
import {useHelpDocumentationNavStyles} from "./HelpDocumentationNavStyles.tsx";

type HelpDocumentationNavProps = {
    navigation: HelpDocumentationNavigation;
    isWide: boolean;
};

const HelpDocumentationNav: React.FC<HelpDocumentationNavProps> = ({navigation, isWide}) =>
{
    const styles = useHelpDocumentationNavStyles();
    const searchRef = useRef<HTMLInputElement | null>(null);
    const {
        sections,
        activeArticle,
        openSection,
        setOpenSection,
        searchQuery,
        setSearchQuery,
        searchResults,
        navigateTo,
    } = navigation;

    useEffect(() =>
    {
        if (!isWide) searchRef.current?.focus();
    }, [isWide]);

    return (
        <nav id="help-documentation-nav"
             aria-label="Help contents"
             className={mergeClasses(styles.nav, isWide && styles.navWide)}>
            <div id="help-documentation-search"
                 className={styles.searchContainer}>
                <SearchBox id="help-documentation-search-input"
                           ref={searchRef}
                           aria-label="Search help"
                           placeholder="Search help"
                           value={searchQuery}
                           className={styles.searchInput}
                           onChange={(_, data) => setSearchQuery(data.value)}/>
            </div>

            {searchResults ? (
                <HelpDocumentationSearchResults results={searchResults}
                                                activeArticleId={activeArticle?.id ?? ""}
                                                onSelectArticle={navigateTo}/>
            ) : (
                <Accordion id="help-documentation-sections"
                           collapsible
                           openItems={openSection ? [openSection] : []}
                           onToggle={(_, data) =>
                               setOpenSection((previous) => previous === data.value ? "" : String(data.value))}>
                    {sections.map((section) => (
                        <AccordionItem id={`help-documentation-section-${section.id}`}
                                       key={section.id}
                                       value={section.id}>
                            <AccordionHeader id={`help-documentation-section-header-${section.id}`}>
                                {section.title}
                            </AccordionHeader>
                            <AccordionPanel id={`help-documentation-section-panel-${section.id}`}>
                                <HelpDocumentationNavSection section={section}
                                                             activeArticleId={activeArticle?.id ?? ""}
                                                             onSelectArticle={navigateTo}/>
                            </AccordionPanel>
                        </AccordionItem>
                    ))}
                </Accordion>
            )}
        </nav>
    );
};

export default HelpDocumentationNav;
