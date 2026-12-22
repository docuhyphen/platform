import {MessageBarBody, Text} from "@fluentui/react-components";
import {useSetupPasswordSuccessStyles} from "./SetupPasswordSuccessStyles.tsx";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

const SetupPasswordSuccess = () =>
{
    const styles = useSetupPasswordSuccessStyles();

    return (
        <div
            id={"setup-password-success-content"}
            className={styles.successContent}>
            <DismissibleMessageBar
                id={"setup-password-success-message"}
                intent={"success"}>
                <MessageBarBody id={"setup-password-success-message-bar-body-1"}>Email and password sign-in has been added successfully.</MessageBarBody>
            </DismissibleMessageBar>
            <Text id={"setup-password-sign-in-guidance"}>
                For your security, your existing sessions have been signed out. Continue to sign in
                again using a connected provider or your new email and password.
            </Text>
        </div>
    );
};

export default SetupPasswordSuccess;
