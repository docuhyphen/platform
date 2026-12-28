import {Text} from "@fluentui/react-components";
import type {SnippetProps} from "../../model/storySectionModels.ts";
import {SkeletonBar} from "./skeleton-bar/SkeletonBar.tsx";
import {SnippetPanel} from "./SnippetPanel.tsx";
import {useSnippetStyles} from "./SnippetStyles.tsx";

const EARLIER_ENTRIES = [
    {id: "first", size: "medium"},
    {id: "second", size: "long"},
] as const;

export function AuditSnippet({id, demo}: SnippetProps)
{
    const styles = useSnippetStyles();
    const latestEntry = demo.auditEntries[1];

    return (
        <SnippetPanel id={id}>
            <div
                id={`${id}-latest`}
                className={styles.row}
            >
                <Text
                    id={`${id}-latest-title`}
                    className={styles.label}
                    truncate
                    wrap={false}
                >
                    {latestEntry.title}
                </Text>
                <Text
                    id={`${id}-latest-time`}
                    className={styles.muted}
                >
                    {latestEntry.time}
                </Text>
            </div>
            {EARLIER_ENTRIES.map(({id: entryId, size}) => (
                <div
                    id={`${id}-${entryId}`}
                    key={entryId}
                    className={styles.row}
                >
                    <SkeletonBar
                        id={`${id}-${entryId}-skeleton`}
                        size={size}
                    />
                </div>
            ))}
        </SnippetPanel>
    );
}
