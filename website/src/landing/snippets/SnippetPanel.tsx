import {Text} from "@fluentui/react-components";
import type {SnippetPanelProps} from "../../model/storySectionModels.ts";
import {SkeletonBar} from "./skeleton-bar/SkeletonBar.tsx";
import {useSnippetStyles} from "./SnippetStyles.tsx";

export function SnippetPanel({id, title, status, children}: SnippetPanelProps)
{
    const styles = useSnippetStyles();

    return (
        <div
            id={id}
            className={styles.panel}
        >
            <div
                id={`${id}-header`}
                className={styles.header}
            >
                {title ? (
                    <Text
                        id={`${id}-title`}
                        className={styles.title}
                        truncate
                        wrap={false}
                    >
                        {title}
                    </Text>
                ) : (
                    <SkeletonBar
                        id={`${id}-title-skeleton`}
                        size="medium"
                    />
                )}
                {status && (
                    <span
                        id={`${id}-status`}
                        className={styles.status}
                    >
                        {status}
                    </span>
                )}
            </div>
            {children}
        </div>
    );
}
