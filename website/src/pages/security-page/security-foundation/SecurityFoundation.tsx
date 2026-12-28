import {Text, Title2} from "@fluentui/react-components";
import {securityFoundation} from "../securityPageData.ts";
import {useSecurityFoundationStyles} from "./SecurityFoundationStyles.tsx";

export function SecurityFoundation()
{
    const styles = useSecurityFoundationStyles();

    return (
        <section
            id="security-foundation"
            className={styles.wrapper}
            aria-labelledby="security-foundation-heading"
        >
            <div
                id="security-foundation-content"
                className={styles.container}
            >
                <Title2
                    id="security-foundation-heading"
                    as="h2"
                    className={styles.heading}
                >
                    Protected underneath
                </Title2>
                <ul
                    id="security-foundation-list"
                    className={styles.grid}
                >
                    {securityFoundation.map(({id, icon: ItemIcon, title, text}) => (
                        <li
                            id={`security-foundation-${id}`}
                            key={id}
                            className={styles.item}
                        >
                            <span
                                id={`security-foundation-${id}-tile`}
                                className={styles.tile}
                                aria-hidden="true"
                            >
                                <ItemIcon id={`security-foundation-${id}-icon`}/>
                            </span>
                            <Text
                                id={`security-foundation-${id}-title`}
                                as="h3"
                                className={styles.title}
                            >
                                {title}
                            </Text>
                            <Text
                                id={`security-foundation-${id}-text`}
                                className={styles.text}
                            >
                                {text}
                            </Text>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
