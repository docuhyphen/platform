import {MessageBarBody} from "@fluentui/react-components";
import {
    BlueprintInformationRequestTemplateVersionDto,
    InformationRequestTemplateStatus
} from "../../../../models/models.tsx";
import {pinnedVersionNotice} from "../blueprintPinnedVersion.ts";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props {
    pinnedVersion: BlueprintInformationRequestTemplateVersionDto;
}

const BlueprintTemplateVersionNotice = ({pinnedVersion}: Props) => {
    const text = pinnedVersionNotice(pinnedVersion);
    if (!text) return null;

    return (
        <DismissibleMessageBar id={"blueprint-information-request-version-notice"}
                               intent={pinnedVersion.status === InformationRequestTemplateStatus.RETIRED ? "warning" : "info"}
                               resetKey={text}>
            <MessageBarBody id={"blueprint-information-request-version-notice-text"}>
                {text}
            </MessageBarBody>
        </DismissibleMessageBar>
    );
};

export default BlueprintTemplateVersionNotice;
