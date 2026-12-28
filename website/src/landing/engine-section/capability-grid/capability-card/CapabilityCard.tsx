import {Text, useRestoreFocusTarget} from "@fluentui/react-components";
import {Add20Regular} from "@fluentui/react-icons";
import type {CapabilityCardProps} from "../../../../model/storySectionModels.ts";
import {useCapabilityCardStyles} from "./CapabilityCardStyles.tsx";
import {CapabilitySnippet} from "./CapabilitySnippet.tsx";

export function CapabilityCard({capability, demo, onRead}: CapabilityCardProps)
{
    const styles = useCapabilityCardStyles();
    const restoreFocusTarget = useRestoreFocusTarget();
    const id = `capability-${capability.id}`;

    return (
        <li
            id={id}
            className={styles.card}
        >
            <div
                id={`${id}-media`}
                className={styles.media}
                aria-hidden="true"
            >
                <CapabilitySnippet
                    capabilityId={capability.id}
                    demo={demo}
                />
            </div>
            <div
                id={`${id}-copy`}
                className={styles.copy}
            >
                <h3
                    id={`${id}-title`}
                    className={styles.title}
                >
                    <button
                        {...restoreFocusTarget}
                        id={`${id}-read`}
                        type="button"
                        className={styles.trigger}
                        aria-haspopup="dialog"
                        aria-describedby={`${id}-summary`}
                        onClick={onRead}
                    >
                        {capability.title}
                    </button>
                </h3>
                <Add20Regular
                    id={`${id}-read-icon`}
                    className={styles.cue}
                    aria-hidden="true"
                />
                <Text
                    id={`${id}-summary`}
                    className={styles.summary}
                >
                    {capability.surfaceSummary}
                </Text>
            </div>
        </li>
    );
}
