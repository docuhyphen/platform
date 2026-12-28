import {mergeClasses, Text} from "@fluentui/react-components";
import {CheckmarkCircle20Filled, Clock20Regular} from "@fluentui/react-icons";
import type {SnippetProps} from "../../model/storySectionModels.ts";
import {SkeletonBar} from "./skeleton-bar/SkeletonBar.tsx";
import {SnippetPanel} from "./SnippetPanel.tsx";
import {useSnippetStyles} from "./SnippetStyles.tsx";

const RECEIVED_ITEMS = [
    {id: "first", size: "long"},
    {id: "second", size: "medium"},
] as const;

export function RequestsSnippet({id, demo}: SnippetProps)
{
    const styles = useSnippetStyles();
    const missingItem = demo.informationRequests[demo.informationRequests.length - 1];

    return (
        <SnippetPanel id={id}>
            {RECEIVED_ITEMS.map(({id: itemId, size}) => (
                <div
                    id={`${id}-${itemId}`}
                    key={itemId}
                    className={styles.row}
                >
                    <CheckmarkCircle20Filled
                        id={`${id}-${itemId}-icon`}
                        className={styles.done}
                    />
                    <SkeletonBar
                        id={`${id}-${itemId}-skeleton`}
                        size={size}
                    />
                </div>
            ))}
            <div
                id={`${id}-missing`}
                className={styles.row}
            >
                <Clock20Regular
                    id={`${id}-missing-icon`}
                    className={styles.waiting}
                />
                <Text
                    id={`${id}-missing-label`}
                    className={styles.label}
                    truncate
                    wrap={false}
                >
                    {missingItem.label}
                </Text>
                <span
                    id={`${id}-missing-status`}
                    className={mergeClasses(styles.status, styles.statusWaiting)}
                >
                    Due today
                </span>
            </div>
        </SnippetPanel>
    );
}
