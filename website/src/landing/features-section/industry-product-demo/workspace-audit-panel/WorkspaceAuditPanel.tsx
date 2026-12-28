import {Text} from "@fluentui/react-components";
import type {WorkspaceAuditEntry} from "../../../../model/workspaceDemoModels.ts";
import {toElementId} from "../../../../shared/toElementId.ts";
import {WorkspacePanelHeading} from "../workspace-panel-heading/WorkspacePanelHeading.tsx";
import {useWorkspaceAuditPanelStyles} from "./WorkspaceAuditPanelStyles.tsx";

export function WorkspaceAuditPanel({entries}: {entries: readonly WorkspaceAuditEntry[]})
{
    const styles = useWorkspaceAuditPanelStyles();

    return (
        <div id="workspace-audit">
            <WorkspacePanelHeading
                id="workspace-audit-heading"
                title="Audit history"
                summary="Newest first"
            />
            <ol
                id="workspace-audit-entries"
                className={styles.entries}
            >
                {entries.map((entry) =>
                {
                    const id = `workspace-audit-${toElementId(entry.title)}`;
                    return (
                        <li
                            id={id}
                            key={entry.title}
                            className={styles.entry}
                        >
                            <Text
                                id={`${id}-time`}
                                className={styles.time}
                            >
                                {entry.time}
                            </Text>
                            <div
                                id={`${id}-copy`}
                                className={styles.copy}
                            >
                                <Text
                                    id={`${id}-title`}
                                    weight="semibold"
                                >
                                    {entry.title}
                                </Text>
                                <Text
                                    id={`${id}-detail`}
                                    className={styles.detail}
                                >
                                    {entry.detail}
                                </Text>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
