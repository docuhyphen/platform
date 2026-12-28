import {Text} from "@fluentui/react-components";
import type {ContactCardProps} from "../../../model/contactModels.ts";
import {useContactCardStyles} from "./ContactCardStyles.tsx";

export function ContactCard({id, title, icon, description, email}: ContactCardProps)
{
    const styles = useContactCardStyles();

    return (
        <article
            id={id}
            className={styles.card}
        >
            <span
                id={`${id}-icon-wrapper`}
                className={styles.icon}
                aria-hidden="true"
            >
                {icon}
            </span>
            <div
                id={`${id}-content`}
                className={styles.content}
            >
                <Text
                    id={`${id}-title`}
                    as="h3"
                    className={styles.title}
                >
                    {title}
                </Text>
                <Text
                    id={`${id}-description`}
                    className={styles.description}
                >
                    {description}
                </Text>
                {email && (
                    <a
                        id={`${id}-email`}
                        className={styles.link}
                        href={`mailto:${email}`}
                    >
                        {email}
                    </a>
                )}
            </div>
        </article>
    );
}
