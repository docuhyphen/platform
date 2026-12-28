import {Text} from "@fluentui/react-components";
import {ArrowUp20Filled, Clock20Regular, PlugConnected20Regular} from "@fluentui/react-icons";
import type {SnippetProps} from "../../../model/storySectionModels.ts";
import {SkeletonBar} from "../../snippets/skeleton-bar/SkeletonBar.tsx";
import {useAssistantChatStyles} from "./AssistantChatStyles.tsx";

export function AssistantChat({id, demo}: SnippetProps)
{
    const styles = useAssistantChatStyles();
    const missingItem = demo.informationRequests[demo.informationRequests.length - 1];

    return (
        <div
            id={id}
            className={styles.window}
            aria-hidden="true"
        >
            <Text
                id={`${id}-question`}
                className={styles.question}
            >
                {`What are we still waiting for on ${demo.exchanges[0].code}?`}
            </Text>
            <div
                id={`${id}-answer`}
                className={styles.answer}
            >
                <span
                    id={`${id}-source`}
                    className={styles.source}
                >
                    <PlugConnected20Regular id={`${id}-source-icon`}/>
                    DocuHyphen
                </span>
                <Text
                    id={`${id}-reply`}
                    className={styles.reply}
                >
                    Just one item. Shall I send a reminder?
                </Text>
                <span
                    id={`${id}-item`}
                    className={styles.item}
                >
                    <Clock20Regular
                        id={`${id}-item-icon`}
                        className={styles.itemIcon}
                    />
                    <Text
                        id={`${id}-item-label`}
                        className={styles.itemLabel}
                    >
                        {missingItem.label}
                    </Text>
                </span>
            </div>
            <div
                id={`${id}-composer`}
                className={styles.composer}
            >
                <SkeletonBar
                    id={`${id}-composer-skeleton`}
                    size="medium"
                />
                <span
                    id={`${id}-send`}
                    className={styles.send}
                >
                    <ArrowUp20Filled id={`${id}-send-icon`}/>
                </span>
            </div>
        </div>
    );
}
