import {mergeClasses, Text} from "@fluentui/react-components";
import {PlayCircle24Filled, PlayCircle24Regular} from "@fluentui/react-icons";
import type {ProcessCardProps} from "../../../model/storySectionModels.ts";
import {useProcessCardStyles} from "./ProcessCardStyles.tsx";

export function ProcessCard({process, isActive, onSelect}: ProcessCardProps)
{
    const styles = useProcessCardStyles();
    const PlayIcon = isActive ? PlayCircle24Filled : PlayCircle24Regular;
    const id = `process-card-${process.profileSlug}`;

    return (
        <li
            id={`${id}-item`}
            className={styles.item}
        >
            <button
                id={id}
                type="button"
                className={mergeClasses(styles.card, isActive && styles.active)}
                aria-current={isActive}
                onClick={onSelect}
            >
                <span
                    id={`${id}-header`}
                    className={styles.header}
                >
                    <Text
                        id={`${id}-title`}
                        className={styles.title}
                    >
                        {process.title}
                    </Text>
                    <PlayIcon
                        id={`${id}-play-icon`}
                        className={styles.playIcon}
                        aria-hidden="true"
                    />
                </span>
                <span
                    id={`${id}-summary`}
                    className={styles.summary}
                >
                    {process.summary}
                </span>
            </button>
        </li>
    );
}
