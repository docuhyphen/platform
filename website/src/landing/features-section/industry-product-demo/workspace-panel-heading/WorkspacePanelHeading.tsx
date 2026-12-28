import {Text} from "@fluentui/react-components";
import type {WorkspacePanelHeadingProps} from "../../../../model/workspaceDemoModels.ts";
import {useWorkspacePanelHeadingStyles} from "./WorkspacePanelHeadingStyles.tsx";

export function WorkspacePanelHeading({id, title, summary}: WorkspacePanelHeadingProps)
{
    const styles = useWorkspacePanelHeadingStyles();

    return (
        <div
            id={id}
            className={styles.heading}
        >
            <Text
                id={`${id}-title`}
                weight="semibold"
            >
                {title}
            </Text>
            <Text
                id={`${id}-summary`}
                className={styles.summary}
            >
                {summary}
            </Text>
        </div>
    );
}
