import {Avatar, mergeClasses, Text} from "@fluentui/react-components";
import type {SnippetProps} from "../../model/storySectionModels.ts";
import {SkeletonBar} from "./skeleton-bar/SkeletonBar.tsx";
import {SnippetPanel} from "./SnippetPanel.tsx";
import {useSnippetStyles} from "./SnippetStyles.tsx";

export function AccessSnippet({id, demo}: SnippetProps)
{
    const styles = useSnippetStyles();
    const viewerName = demo.informationRequests[0].respondent;

    return (
        <SnippetPanel id={id}>
            <div
                id={`${id}-owner`}
                className={styles.row}
            >
                <Avatar
                    id={`${id}-owner-avatar`}
                    name={demo.persona.name}
                    size={24}
                    color="brand"
                    aria-hidden="true"
                />
                <SkeletonBar
                    id={`${id}-owner-skeleton`}
                    size="medium"
                />
                <SkeletonBar
                    id={`${id}-owner-role-skeleton`}
                    size="short"
                    className={styles.trailing}
                />
            </div>
            <div
                id={`${id}-viewer`}
                className={styles.row}
            >
                <Avatar
                    id={`${id}-viewer-avatar`}
                    name={viewerName}
                    size={24}
                    color="brand"
                    aria-hidden="true"
                />
                <Text
                    id={`${id}-viewer-name`}
                    className={styles.label}
                    truncate
                    wrap={false}
                >
                    {viewerName}
                </Text>
                <span
                    id={`${id}-viewer-role`}
                    className={mergeClasses(styles.status, styles.chip)}
                >
                    View only
                </span>
            </div>
        </SnippetPanel>
    );
}
