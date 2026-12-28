import {Text} from "@fluentui/react-components";
import type {SnippetProps} from "../../model/storySectionModels.ts";
import {SkeletonBar} from "./skeleton-bar/SkeletonBar.tsx";
import {SnippetPanel} from "./SnippetPanel.tsx";
import {useSnippetStyles} from "./SnippetStyles.tsx";

const PAYLOAD_LINES = [
    {id: "first", size: "medium"},
    {id: "second", size: "short"},
] as const;

export function WebhookSnippet({id, demo}: SnippetProps)
{
    const styles = useSnippetStyles();

    return (
        <SnippetPanel
            id={id}
            title="Webhook"
            status="200 OK"
        >
            <div
                id={`${id}-exchange`}
                className={styles.row}
            >
                <SkeletonBar
                    id={`${id}-exchange-skeleton`}
                    size="short"
                />
                <Text
                    id={`${id}-exchange-code`}
                    className={styles.trailing}
                    weight="semibold"
                >
                    {demo.exchanges[0].code}
                </Text>
            </div>
            {PAYLOAD_LINES.map(({id: lineId, size}) => (
                <div
                    id={`${id}-${lineId}`}
                    key={lineId}
                    className={styles.row}
                >
                    <SkeletonBar
                        id={`${id}-${lineId}-label-skeleton`}
                        size="short"
                    />
                    <SkeletonBar
                        id={`${id}-${lineId}-value-skeleton`}
                        size={size}
                        className={styles.trailing}
                    />
                </div>
            ))}
        </SnippetPanel>
    );
}
