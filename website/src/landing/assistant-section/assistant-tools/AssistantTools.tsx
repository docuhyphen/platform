import type {AssistantElementProps} from "../../../model/assistantModels.ts";
import {toElementId} from "../../../shared/toElementId.ts";
import {ASSISTANT_TOOLS} from "../assistantCopy.ts";
import {useAssistantToolsStyles} from "./AssistantToolsStyles.tsx";

export function AssistantTools({id}: AssistantElementProps)
{
    const styles = useAssistantToolsStyles();

    return (
        <ul
            id={id}
            className={styles.tools}
        >
            {ASSISTANT_TOOLS.map((tool) => (
                <li
                    id={`${id}-${toElementId(tool)}`}
                    key={tool}
                    className={styles.tool}
                >
                    {tool}
                </li>
            ))}
        </ul>
    );
}
