import {
    Button,
    DrawerBody,
    DrawerFooter,
    DrawerHeader,
    OverlayDrawer,
    useRestoreFocusTarget,
} from "@fluentui/react-components";
import {Dismiss24Regular, Navigation24Regular} from "@fluentui/react-icons";
import {useState} from "react";
import {Link} from "react-router-dom";
import type {ActivePathProps} from "../../../model/navigationModels.ts";
import {SIGN_IN_URL, SIGN_UP_URL} from "../../shared.ts";
import {MOBILE_NAVIGATION} from "../../siteNavigation.ts";
import {INDUSTRY_PAGES_ENABLED} from "../../industryOptions.ts";
import {MobileNavigationIndustries} from "./mobile-navigation-industries/MobileNavigationIndustries.tsx";
import {useMobileNavigationDrawerStyles} from "./MobileNavigationDrawerStyles.tsx";

export function MobileNavigationDrawer({activePath}: ActivePathProps)
{
    const styles = useMobileNavigationDrawerStyles();
    const [isOpen, setIsOpen] = useState(false);
    const restoreFocusTarget = useRestoreFocusTarget();
    const close = () => setIsOpen(false);

    return (
        <>
            <Button
                {...restoreFocusTarget}
                id="mobile-navigation-trigger"
                appearance="subtle"
                shape="circular"
                className={styles.trigger}
                aria-label="Open menu"
                aria-expanded={isOpen}
                icon={<Navigation24Regular id="mobile-navigation-trigger-icon"/>}
                onClick={() => setIsOpen(true)}
            />
            <OverlayDrawer
                id="mobile-navigation-drawer"
                open={isOpen}
                position="end"
                className={styles.drawer}
                aria-label="Menu"
                onOpenChange={(_, data) => setIsOpen(data.open)}
            >
                <DrawerHeader
                    id="mobile-navigation-header"
                    className={styles.header}
                >
                    <Button
                        id="mobile-navigation-close"
                        appearance="subtle"
                        shape="circular"
                        className={styles.closeButton}
                        aria-label="Close menu"
                        icon={<Dismiss24Regular id="mobile-navigation-close-icon"/>}
                        onClick={close}
                    />
                </DrawerHeader>
                <DrawerBody id="mobile-navigation-body">
                    <nav
                        id="mobile-navigation-links"
                        className={styles.links}
                        aria-label="Site"
                    >
                        {MOBILE_NAVIGATION.map((link) => (
                            <Link
                                id={`mobile-navigation-${link.id}`}
                                key={link.id}
                                to={link.to}
                                className={styles.link}
                                aria-current={activePath === link.to ? "page" : undefined}
                                onClick={close}
                            >
                                {link.label}
                            </Link>
                        ))}
                        {INDUSTRY_PAGES_ENABLED && (
                            <MobileNavigationIndustries
                                activePath={activePath}
                                onNavigate={close}
                            />
                        )}
                    </nav>
                </DrawerBody>
                <DrawerFooter
                    id="mobile-navigation-footer"
                    className={styles.footer}
                >
                    <Button
                        id="mobile-navigation-start-free"
                        appearance="primary"
                        as="a"
                        shape="circular"
                        className={styles.action}
                        href={SIGN_UP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Start Free
                    </Button>
                    <Button
                        id="mobile-navigation-sign-in"
                        appearance="secondary"
                        as="a"
                        shape="circular"
                        className={styles.action}
                        href={SIGN_IN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Sign in
                    </Button>
                </DrawerFooter>
            </OverlayDrawer>
        </>
    );
}
