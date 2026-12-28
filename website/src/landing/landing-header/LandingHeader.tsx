import {Button} from "@fluentui/react-components";
import {Link, useLocation} from "react-router-dom";
import AppLogo from "../../app-logo/AppLogo.tsx";
import {SIGN_UP_URL} from "../shared.ts";
import {DesktopNavigationLinks} from "./desktop-navigation-links/DesktopNavigationLinks.tsx";
import {HeaderUtilityLinks} from "./header-utility-links/HeaderUtilityLinks.tsx";
import {IndustryContextMenu} from "./industry-context-menu/IndustryContextMenu.tsx";
import {useLandingHeaderStyles} from "./LandingHeaderStyles.tsx";
import {MobileNavigationDrawer} from "./mobile-navigation-drawer/MobileNavigationDrawer.tsx";

export function LandingHeader()
{
    const styles = useLandingHeaderStyles();
    const {pathname} = useLocation();

    return (
        <header
            id="landing-header"
            className={styles.wrapper}
        >
            <HeaderUtilityLinks activePath={pathname}/>
            <nav
                id="landing-primary-navigation"
                className={styles.nav}
                aria-label="Primary"
            >
                <div
                    id="landing-navigation-left"
                    className={styles.leftGroup}
                >
                    <Link
                        id="landing-home-link"
                        to="/"
                        aria-label="DocuHyphen home"
                        className={styles.logo}
                    >
                        <AppLogo
                            idPrefix="landing-header"
                            inHeader
                        />
                    </Link>
                    <span
                        id="landing-navigation-separator"
                        className={styles.separator}
                        aria-hidden="true"
                    />
                    <IndustryContextMenu/>
                </div>
                <div
                    id="landing-navigation-actions"
                    className={styles.rightGroup}
                >
                    <DesktopNavigationLinks activePath={pathname}/>
                    <Button
                        id="landing-start-free"
                        appearance="primary"
                        as="a"
                        className={styles.startFreeButton}
                        target="_blank"
                        rel="noopener noreferrer"
                        shape="circular"
                        href={SIGN_UP_URL}
                    >
                        Start Free
                    </Button>
                    <MobileNavigationDrawer activePath={pathname}/>
                </div>
            </nav>
        </header>
    );
}
