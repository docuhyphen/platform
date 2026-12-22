import {Button, MessageBarBody, Subtitle1, Text, Tooltip} from "@fluentui/react-components";
import {ArrowLeftRegular} from "@fluentui/react-icons";
import {useNavigate} from "react-router-dom";
import {useEmailConfirmInvalidLinkStyles} from "./EmailConfirmInvalidLinkStyles.tsx";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface EmailConfirmInvalidLinkProps
{
    tokenError?: string;
}

const EmailConfirmInvalidLink = ({tokenError}: EmailConfirmInvalidLinkProps) =>
{
    const navigate = useNavigate();
    const authorizationStyles = useEmailConfirmInvalidLinkStyles();

    return <div
        id={"email-confirm-invalid-link"}
        className={authorizationStyles.authorizationFormSection}>
        <Subtitle1
            id={"email-confirm-invalid-title"}
            align={"center"}>
            <Tooltip content="Back"
                     relationship={"label"}>
                <Button
                    id={"email-confirm-invalid-back-btn"}
                    shape={"circular"}
                    icon={<ArrowLeftRegular/>}
                    appearance={"transparent"}
                    onClick={() => navigate("/sign-up")}
                />
            </Tooltip>
            Verification link issue
        </Subtitle1>
        <DismissibleMessageBar
            id={"email-confirm-invalid-message"}
            intent={"warning"}>
            <MessageBarBody id={"email-confirm-invalid-message-body"}>
                <Text id={"email-confirm-invalid-link-text-1"}
                      size={200}>
                    {tokenError || "This verification link is invalid or has expired."}
                    {" "}Please start sign-up again to receive a new email.
                </Text>
            </MessageBarBody>
        </DismissibleMessageBar>
        <Button
            id={"email-confirm-back-to-signup-btn"}
            onClick={() => navigate("/sign-up")}
            appearance={"primary"}
            shape={"circular"}>
            Back to sign up
        </Button>
    </div>;
};

export default EmailConfirmInvalidLink;
