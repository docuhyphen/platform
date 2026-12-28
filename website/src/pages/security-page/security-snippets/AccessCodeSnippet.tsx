import {Text} from "@fluentui/react-components";
import {SnippetPanel} from "../../../landing/snippets/SnippetPanel.tsx";
import type {SecuritySnippetProps} from "../../../model/securityModels.ts";
import {useSecuritySnippetStyles} from "./SecuritySnippetStyles.tsx";

const CODE_DIGITS = [
    {id: "first", digit: "4"},
    {id: "second", digit: "0"},
    {id: "third", digit: "7"},
    {id: "fourth", digit: ""},
    {id: "fifth", digit: ""},
    {id: "sixth", digit: ""},
] as const;

export function AccessCodeSnippet({id}: SecuritySnippetProps)
{
    const styles = useSecuritySnippetStyles();

    return (
        <SnippetPanel
            id={id}
            title="Access code"
        >
            <div
                id={`${id}-digits`}
                className={styles.digits}
            >
                {CODE_DIGITS.map(({id: digitId, digit}) => (
                    <span
                        id={`${id}-${digitId}`}
                        key={digitId}
                        className={styles.digit}
                    >
                        {digit}
                    </span>
                ))}
            </div>
            <Text
                id={`${id}-expiry`}
                className={styles.caption}
            >
                Access lasts 7 days
            </Text>
        </SnippetPanel>
    );
}
