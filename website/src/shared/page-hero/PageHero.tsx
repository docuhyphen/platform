import {Text, Title1} from "@fluentui/react-components";
import type {PageHeroProps} from "../../model/pageSectionModels.ts";
import {usePageHeroStyles} from "./PageHeroStyles.tsx";

export function PageHero({idPrefix, title, description, children}: PageHeroProps)
{
    const styles = usePageHeroStyles();

    return (
        <section
            id={`${idPrefix}-introduction`}
            className={styles.wrapper}
            aria-labelledby={`${idPrefix}-page-title`}
        >
            <div
                id={`${idPrefix}-introduction-content`}
                className={styles.container}
            >
                <div
                    id={`${idPrefix}-introduction-copy`}
                    className={styles.copy}
                >
                    <Title1
                        id={`${idPrefix}-page-title`}
                        as="h1"
                        className={styles.heading}
                    >
                        {title}
                    </Title1>
                    <Text
                        id={`${idPrefix}-page-description`}
                        as="p"
                        className={styles.description}
                    >
                        {description}
                    </Text>
                </div>
                {children}
            </div>
        </section>
    );
}
