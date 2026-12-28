import {Accordion, AccordionHeader, AccordionItem, AccordionPanel} from "@fluentui/react-components";
import {Link} from "react-router-dom";
import type {MobileNavigationIndustriesProps} from "../../../../model/navigationModels.ts";
import {INDUSTRY_PAGE_LINKS} from "../../../industryOptions.ts";
import {useMobileNavigationIndustriesStyles} from "./MobileNavigationIndustriesStyles.tsx";

export function MobileNavigationIndustries({activePath, onNavigate}: MobileNavigationIndustriesProps)
{
    const styles = useMobileNavigationIndustriesStyles();

    return (
        <Accordion
            id="mobile-navigation-industries"
            collapsible
        >
            <AccordionItem
                id="mobile-navigation-industries-item"
                value="industries"
            >
                <AccordionHeader
                    id="mobile-navigation-industries-header"
                    className={styles.header}
                    expandIconPosition="end"
                    size="extra-large"
                >
                    Explore industry pages
                </AccordionHeader>
                <AccordionPanel
                    id="mobile-navigation-industries-panel"
                    className={styles.panel}
                >
                    {INDUSTRY_PAGE_LINKS.map((page) => (
                        <Link
                            id={`mobile-navigation-industry-${page.slug}`}
                            key={page.slug}
                            to={page.to}
                            className={styles.link}
                            aria-current={activePath === page.to ? "page" : undefined}
                            onClick={onNavigate}
                        >
                            {page.label}
                        </Link>
                    ))}
                </AccordionPanel>
            </AccordionItem>
        </Accordion>
    );
}
