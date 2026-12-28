import {Text} from "@fluentui/react-components";
import {Link} from "react-router-dom";
import AppLogo from "../../app-logo/AppLogo.tsx";
import {FOOTER_NAVIGATION} from "../../landing/siteNavigation.ts";
import {useSiteFooterStyles} from "./SiteFooterStyles.tsx";

export function SiteFooter()
{
    const styles = useSiteFooterStyles();
    const year = new Date().getFullYear();

    return (
        <footer
            id="site-footer"
            className={styles.footer}
        >
            <div
                id="site-footer-content"
                className={styles.inner}
            >
                <div
                    id="site-footer-brand"
                    className={styles.brand}
                >
                    <AppLogo idPrefix="site-footer"/>
                    <Text
                        id="site-footer-copyright"
                        className={styles.copyright}
                    >
                        &copy; {year} DocuHyphen. All rights reserved.
                    </Text>
                </div>
                {FOOTER_NAVIGATION.map((group) => (
                    <nav
                        id={`site-footer-${group.id}`}
                        key={group.id}
                        className={styles.group}
                        aria-labelledby={`site-footer-${group.id}-title`}
                    >
                        <Text
                            id={`site-footer-${group.id}-title`}
                            as="h2"
                            className={styles.groupTitle}
                        >
                            {group.title}
                        </Text>
                        {group.links.map((link) => (
                            <Link
                                id={`site-footer-${group.id}-${link.id}`}
                                key={link.id}
                                to={link.to}
                                className={styles.link}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                ))}
            </div>
        </footer>
    );
}
