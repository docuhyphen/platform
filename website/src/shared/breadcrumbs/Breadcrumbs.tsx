import {Text} from "@fluentui/react-components";
import {ChevronRight16Regular} from "@fluentui/react-icons";
import {Link} from "react-router-dom";
import {Fragment} from "react";
import {toElementId} from "../toElementId.ts";
import {useBreadcrumbsStyles} from "./BreadcrumbsStyles.tsx";

type Crumb = {
    label: string;
    to?: string;
};

export function Breadcrumbs({trail}: {trail: Crumb[]})
{
    const styles = useBreadcrumbsStyles();

    return (
        <nav id={"page-breadcrumbs"}
             className={styles.wrapper}
             aria-label="Breadcrumb">
            {trail.map((crumb, i) => {
                const isLast = i === trail.length - 1;
                const crumbKey = toElementId(crumb.label);
                return (
                    <Fragment key={`${crumb.label}-${i}`}>
                        {crumb.to && !isLast ? (
                            <Link id={`breadcrumb-${crumbKey}`}
                                  to={crumb.to}
                                  className={styles.link}>
                                {crumb.label}
                            </Link>
                        ) : (
                            <Text id={`breadcrumb-${crumbKey}`}
                                  className={isLast ? styles.current : undefined}
                                  aria-current={isLast ? "page" : undefined}>
                                {crumb.label}
                            </Text>
                        )}
                        {!isLast && <ChevronRight16Regular id={`breadcrumb-separator-${crumbKey}`}
                                                           className={styles.separator}/>}
                    </Fragment>
                );
            })}
        </nav>
    );
}
