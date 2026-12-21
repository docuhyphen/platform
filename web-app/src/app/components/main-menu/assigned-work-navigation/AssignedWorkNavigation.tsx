import {Button, Tooltip} from "@fluentui/react-components";
import {useNavigate} from "react-router-dom";
import {
    useInformationRequestAvailability
} from "../../../information-requests/capabilities/useInformationRequestAvailability.ts";
import {
    useInformationRequestCapabilities
} from "../../../information-requests/capabilities/useInformationRequestCapabilities.ts";
import {
    INFORMATION_REQUEST_ASSIGNED_WORK_PATH
} from "../../../information-requests/shared/informationRequestWorkspacePaths.ts";
import {ReviewQueueIcon} from "../../IconBundles.tsx";

const AssignedWorkNavigation = () =>
{
    const navigate = useNavigate();
    const capabilities = useInformationRequestCapabilities();
    const {workspaceEnabled} = useInformationRequestAvailability();

    if (!workspaceEnabled || !capabilities?.assignedWork) return null;

    return (
        <Tooltip content={"Assigned to you"}
                 relationship={"label"}>
            <Button id={"information-request-assigned-work-nav-btn"}
                    icon={<ReviewQueueIcon/>}
                    shape={"circular"}
                    appearance={"subtle"}
                    onClick={() => navigate(INFORMATION_REQUEST_ASSIGNED_WORK_PATH)}/>
        </Tooltip>
    );
};

export default AssignedWorkNavigation;
