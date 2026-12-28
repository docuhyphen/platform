import {Link} from "react-router-dom";
import type {ActivePathProps} from "../../../model/navigationModels.ts";
import {SIGN_IN_URL} from "../../shared.ts";
import {UTILITY_NAVIGATION} from "../../siteNavigation.ts";
import {useHeaderUtilityLinksStyles} from "./HeaderUtilityLinksStyles.tsx";

export function HeaderUtilityLinks({activePath}: ActivePathProps)
{
    const styles = useHeaderUtilityLinksStyles();

    return (
        <nav
            id="landing-utility-navigation"
            className={styles.strip}
            aria-label="Utility"
        >
            <div
                id="landing-utility-links"
                className={styles.links}
            >
                {UTILITY_NAVIGATION.map((link) => (
                    <Link
                        id={`landing-utility-${link.id}`}
                        key={link.id}
                        to={link.to}
                        className={styles.link}
                        aria-current={activePath === link.to ? "page" : undefined}
                    >
                        {link.label}
                    </Link>
                ))}
                <a
                    id="landing-utility-sign-in"
                    className={styles.link}
                    href={SIGN_IN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Sign in
                </a>
            </div>
        </nav>
    );
}
