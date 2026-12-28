import {mergeClasses} from "@fluentui/react-components";
import {Laptop20Regular, Phone20Regular} from "@fluentui/react-icons";
import {SkeletonBar} from "../../../landing/snippets/skeleton-bar/SkeletonBar.tsx";
import {SnippetPanel} from "../../../landing/snippets/SnippetPanel.tsx";
import {useSnippetStyles} from "../../../landing/snippets/SnippetStyles.tsx";
import type {SecuritySnippetProps} from "../../../model/securityModels.ts";
import {useSecuritySnippetStyles} from "./SecuritySnippetStyles.tsx";

export function SessionsSnippet({id}: SecuritySnippetProps)
{
    const rowStyles = useSnippetStyles();
    const styles = useSecuritySnippetStyles();

    return (
        <SnippetPanel id={id}>
            <div
                id={`${id}-current`}
                className={rowStyles.row}
            >
                <Laptop20Regular id={`${id}-current-icon`}/>
                <SkeletonBar
                    id={`${id}-current-skeleton`}
                    size="medium"
                />
                <span
                    id={`${id}-current-status`}
                    className={mergeClasses(rowStyles.status, rowStyles.trailing)}
                >
                    This device
                </span>
            </div>
            <div
                id={`${id}-other`}
                className={rowStyles.row}
            >
                <Phone20Regular id={`${id}-other-icon`}/>
                <SkeletonBar
                    id={`${id}-other-skeleton`}
                    size="medium"
                />
                <span
                    id={`${id}-other-status`}
                    className={mergeClasses(rowStyles.status, rowStyles.trailing, styles.revoked)}
                >
                    Revoked
                </span>
            </div>
        </SnippetPanel>
    );
}
