import {MessageBarBody} from "@fluentui/react-components";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface Props
{
    accessCodeStatus: string;
    invitationStatus: string;
    accessCodeError: string;
    invitationError: string;
}

const ExchangeSettingsStatusMessages = ({accessCodeStatus, invitationStatus, accessCodeError, invitationError}: Props) =>
    (
        <>
            {accessCodeStatus && (
                <DismissibleMessageBar id={"access-mgmt-access-code-status"}
                                       intent={"success"}
                                       resetKey={accessCodeStatus}>
                    <MessageBarBody id={"access-mgmt-access-code-status-body"}>{accessCodeStatus}</MessageBarBody>
                </DismissibleMessageBar>
            )}
            {invitationStatus && (
                <DismissibleMessageBar id={"access-mgmt-invitation-status"}
                                       intent={"success"}
                                       resetKey={invitationStatus}>
                    <MessageBarBody id={"access-mgmt-invitation-status-body"}>{invitationStatus}</MessageBarBody>
                </DismissibleMessageBar>
            )}
            {accessCodeError && (
                <DismissibleMessageBar id={"access-mgmt-access-code-error"}
                                       intent={"error"}
                                       resetKey={accessCodeError}>
                    <MessageBarBody id={"access-mgmt-access-code-error-body"}>{accessCodeError}</MessageBarBody>
                </DismissibleMessageBar>
            )}
            {invitationError && (
                <DismissibleMessageBar id={"access-mgmt-invitation-error"}
                                       intent={"error"}
                                       resetKey={invitationError}>
                    <MessageBarBody id={"access-mgmt-invitation-error-body"}>{invitationError}</MessageBarBody>
                </DismissibleMessageBar>
            )}
        </>
    );

export default ExchangeSettingsStatusMessages;
