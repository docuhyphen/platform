import {Field, Input, MessageBarBody, Text} from "@fluentui/react-components";
import PasswordRequirementsInfo from "../PasswordRequirementsInfo.tsx";
import {useSetupPasswordFieldsStyles} from "./SetupPasswordFieldsStyles.tsx";
import DismissibleMessageBar from "../../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

interface SetupPasswordFieldsProps
{
    password: string;
    confirmationPassword: string;
    saving: boolean;
    error?: string;
    onPasswordChange: (value: string) => void;
    onConfirmationPasswordChange: (value: string) => void;
}

const SetupPasswordFields = ({
    password,
    confirmationPassword,
    saving,
    error,
    onPasswordChange,
    onConfirmationPasswordChange,
}: SetupPasswordFieldsProps) =>
{
    const styles = useSetupPasswordFieldsStyles();

    return <>
        <Text
            id={"setup-password-dialog-guidance"}
            className={styles.guidance}>
            Create a password so you can sign in without relying on a connected provider.
            You will be signed out on all devices.
        </Text>
        {error && (
            <DismissibleMessageBar
                id={"setup-password-dialog-error"}
                intent={"error"}
                resetKey={error}>
                <MessageBarBody id={"setup-password-fields-message-bar-body-1"}>{error}</MessageBarBody>
            </DismissibleMessageBar>
        )}
        <Field id={"setup-password-fields-field-1"}
               label={"Password"}>
            <Input
                id={"setup-password-input"}
                type={"password"}
                value={password}
                maxLength={128}
                disabled={saving}
                onChange={(_, data) => onPasswordChange(data.value)}
                contentAfter={<PasswordRequirementsInfo/>}
            />
        </Field>
        <Field id={"setup-password-fields-field-2"}
               label={"Confirm password"}>
            <Input
                id={"setup-password-confirmation-input"}
                type={"password"}
                value={confirmationPassword}
                maxLength={128}
                disabled={saving}
                onChange={(_, data) => onConfirmationPasswordChange(data.value)}
            />
        </Field>
    </>;
};

export default SetupPasswordFields;
