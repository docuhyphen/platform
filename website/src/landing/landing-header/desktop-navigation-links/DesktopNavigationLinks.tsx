import {Link} from "react-router-dom";
import type {ActivePathProps} from "../../../model/navigationModels.ts";
import {DESKTOP_NAVIGATION} from "../../siteNavigation.ts";
import {useDesktopNavigationLinksStyles} from "./DesktopNavigationLinksStyles.tsx";

export function DesktopNavigationLinks({activePath}: ActivePathProps)
{
    const styles = useDesktopNavigationLinksStyles();

    return (
        <div
            id="landing-desktop-links"
            className={styles.links}
        >
            {DESKTOP_NAVIGATION.map((link) => (
                <Link
                    id={`landing-desktop-${link.id}`}
                    key={link.id}
                    to={link.to}
                    className={styles.link}
                    aria-current={activePath === link.to ? "page" : undefined}
                >
                    {link.label}
                </Link>
            ))}
        </div>
    );
}
