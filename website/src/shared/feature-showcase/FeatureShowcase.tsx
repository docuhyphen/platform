import {mergeClasses, Text, Title2} from "@fluentui/react-components";
import type {FeatureShowcaseProps} from "../../model/pageSectionModels.ts";
import {useFeatureShowcaseStyles} from "./FeatureShowcaseStyles.tsx";

export function FeatureShowcase({id, title, layout, features}: FeatureShowcaseProps)
{
    const styles = useFeatureShowcaseStyles();
    const isRows = layout === "rows";

    return (
        <section
            id={id}
            className={styles.wrapper}
            aria-labelledby={`${id}-heading`}
        >
            <div
                id={`${id}-content`}
                className={styles.container}
            >
                <Title2
                    id={`${id}-heading`}
                    as="h2"
                    className={styles.heading}
                >
                    {title}
                </Title2>
                <ul
                    id={`${id}-list`}
                    className={isRows ? styles.rows : styles.grid}
                >
                    {features.map((feature) =>
                    {
                        const featureId = `${id}-${feature.id}`;
                        return (
                            <li
                                id={featureId}
                                key={feature.id}
                                className={mergeClasses(styles.card, isRows ? styles.row : styles.feature)}
                            >
                                <div
                                    id={`${featureId}-media`}
                                    className={mergeClasses(styles.media, isRows && styles.rowMedia)}
                                    aria-hidden="true"
                                >
                                    {feature.snippet}
                                </div>
                                <div
                                    id={`${featureId}-copy`}
                                    className={styles.copy}
                                >
                                    {feature.label && (
                                        <Text
                                            id={`${featureId}-label`}
                                            className={styles.label}
                                        >
                                            {feature.label}
                                        </Text>
                                    )}
                                    <Text
                                        id={`${featureId}-title`}
                                        as="h3"
                                        className={styles.title}
                                    >
                                        {feature.title}
                                    </Text>
                                    <Text
                                        id={`${featureId}-text`}
                                        className={styles.text}
                                    >
                                        {feature.text}
                                    </Text>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
