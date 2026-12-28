import {Text} from "@fluentui/react-components";
import type {SnippetProps} from "../../model/storySectionModels.ts";
import {SkeletonBar} from "./skeleton-bar/SkeletonBar.tsx";
import {SnippetPanel} from "./SnippetPanel.tsx";
import {useFieldsSnippetStyles} from "./FieldsSnippetStyles.tsx";

const QUIET_FIELDS = ["first", "second"] as const;

export function FieldsSnippet({id, demo}: SnippetProps)
{
    const styles = useFieldsSnippetStyles();
    const [leadField] = demo.businessFields;

    return (
        <SnippetPanel
            id={id}
            status="Blueprint applied"
        >
            <div
                id={`${id}-fields`}
                className={styles.fields}
            >
                <div
                    id={`${id}-lead`}
                    className={styles.leadField}
                >
                    <Text
                        id={`${id}-lead-label`}
                        className={styles.label}
                    >
                        {leadField.label}
                    </Text>
                    <Text
                        id={`${id}-lead-value`}
                        className={styles.value}
                        truncate
                        wrap={false}
                    >
                        {leadField.value}
                    </Text>
                </div>
                {QUIET_FIELDS.map((field) => (
                    <div
                        id={`${id}-${field}`}
                        key={field}
                        className={styles.quietField}
                    >
                        <SkeletonBar
                            id={`${id}-${field}-skeleton`}
                            size="long"
                        />
                    </div>
                ))}
            </div>
        </SnippetPanel>
    );
}
