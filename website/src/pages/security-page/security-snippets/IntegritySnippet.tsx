import {Text} from "@fluentui/react-components";
import {ShieldCheckmark24Filled} from "@fluentui/react-icons";
import {SkeletonBar} from "../../../landing/snippets/skeleton-bar/SkeletonBar.tsx";
import {SnippetPanel} from "../../../landing/snippets/SnippetPanel.tsx";
import {useSnippetStyles} from "../../../landing/snippets/SnippetStyles.tsx";
import type {SecuritySnippetProps} from "../../../model/securityModels.ts";

const RECORD_LINES = [
    {id: "first", size: "long"},
    {id: "second", size: "medium"},
] as const;

export function IntegritySnippet({id}: SecuritySnippetProps)
{
    const styles = useSnippetStyles();

    return (
        <SnippetPanel
            id={id}
            title="Integrity"
        >
            <div
                id={`${id}-result`}
                className={styles.row}
            >
                <ShieldCheckmark24Filled
                    id={`${id}-result-icon`}
                    className={styles.done}
                />
                <Text id={`${id}-result-label`}>All streams valid</Text>
            </div>
            {RECORD_LINES.map(({id: lineId, size}) => (
                <div
                    id={`${id}-${lineId}`}
                    key={lineId}
                    className={styles.row}
                >
                    <SkeletonBar
                        id={`${id}-${lineId}-skeleton`}
                        size={size}
                    />
                </div>
            ))}
        </SnippetPanel>
    );
}
