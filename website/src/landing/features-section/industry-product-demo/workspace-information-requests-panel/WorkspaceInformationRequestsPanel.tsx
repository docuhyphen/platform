import {Badge, Text} from "@fluentui/react-components";
import {CheckmarkCircle20Filled} from "@fluentui/react-icons";
import type {WorkspaceInformationRequest} from "../../../../model/workspaceDemoModels.ts";
import {toElementId} from "../../../../shared/toElementId.ts";
import {WorkspacePanelHeading} from "../workspace-panel-heading/WorkspacePanelHeading.tsx";
import {useWorkspaceInformationRequestsPanelStyles} from "./WorkspaceInformationRequestsPanelStyles.tsx";

export function WorkspaceInformationRequestsPanel({requests}: {requests: readonly WorkspaceInformationRequest[]})
{
    const styles = useWorkspaceInformationRequestsPanelStyles();

    return (
        <div id="workspace-information-requests">
            <WorkspacePanelHeading
                id="workspace-information-requests-heading"
                title="Requested items"
                summary={`${requests.length} of ${requests.length} reviewed`}
            />
            <ul
                id="workspace-information-requests-list"
                className={styles.list}
            >
                {requests.map((request) =>
                {
                    const id = `workspace-request-${toElementId(request.label)}`;
                    return (
                        <li
                            id={id}
                            key={request.label}
                            className={styles.item}
                        >
                            <CheckmarkCircle20Filled
                                id={`${id}-icon`}
                                className={styles.icon}
                                aria-hidden="true"
                            />
                            <div
                                id={`${id}-copy`}
                                className={styles.copy}
                            >
                                <Text
                                    id={`${id}-label`}
                                    weight="semibold"
                                >
                                    {request.label}
                                </Text>
                                <Text
                                    id={`${id}-respondent`}
                                    className={styles.respondent}
                                >
                                    {request.respondent}
                                </Text>
                            </div>
                            <Badge
                                id={`${id}-status`}
                                appearance="tint"
                                color={request.outcome === "Satisfied" ? "success" : "warning"}
                                size="extra-large"
                                className={styles.badge}
                            >
                                {request.outcome}
                            </Badge>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
