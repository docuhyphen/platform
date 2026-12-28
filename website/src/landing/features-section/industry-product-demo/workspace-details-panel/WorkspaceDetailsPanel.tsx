import type {WorkspaceBusinessField} from "../../../../model/workspaceDemoModels.ts";
import {toElementId} from "../../../../shared/toElementId.ts";
import {WorkspacePanelHeading} from "../workspace-panel-heading/WorkspacePanelHeading.tsx";
import {useWorkspaceDetailsPanelStyles} from "./WorkspaceDetailsPanelStyles.tsx";

export function WorkspaceDetailsPanel({fields}: {fields: readonly WorkspaceBusinessField[]})
{
    const styles = useWorkspaceDetailsPanelStyles();

    return (
        <div id="workspace-details">
            <WorkspacePanelHeading
                id="workspace-details-heading"
                title="Business Fields"
                summary={`${fields.length} of ${fields.length} complete`}
            />
            <dl
                id="workspace-details-fields"
                className={styles.fields}
            >
                {fields.map((field) =>
                {
                    const id = `workspace-field-${toElementId(field.label)}`;
                    return (
                        <div
                            id={id}
                            key={field.label}
                            className={styles.field}
                        >
                            <dt
                                id={`${id}-label`}
                                className={styles.label}
                            >
                                {field.label}
                            </dt>
                            <dd
                                id={`${id}-value`}
                                className={styles.value}
                            >
                                {field.value}
                            </dd>
                        </div>
                    );
                })}
            </dl>
        </div>
    );
}
