import {ChangeEvent, KeyboardEvent, useState} from "react";
import {
    Button,
    Field,
    Input,
    InputOnChangeData,
    MessageBarBody,
} from "@fluentui/react-components";
import {MfaMethod} from "../../../models/models.tsx";
import AlternativeMfaMethodDialog from "./alternative-method-dialog/AlternativeMfaMethodDialog.tsx";
import SignInMfaActionRow from "./sign-in-mfa-action-row/SignInMfaActionRow.tsx";
import {useSignInMfaStepStyles} from "./SignInMfaStepStyles.tsx";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";
interface SignInMfaStepProps
{
    message: string;
    method: MfaMethod;
    emailFallbackEnabled: boolean;
    code: string;
    successMessage: string;
    sessionExpired: boolean;
    busy: boolean;
    resending: boolean;
    resendCooldownRemaining: number;
    buttonWithLoadingClassName: string;
    onCodeChange: (event: ChangeEvent<HTMLInputElement>, data: InputOnChangeData) => void;
    onCodeKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
    onResend: () => void;
    onUseEmailFallback: () => void;
    onVerify: () => void;
    onStartOver: () => void;
}

const SignInMfaStep = ({
    message,
    method,
    emailFallbackEnabled,
    code,
    successMessage,
    sessionExpired,
    busy,
    resending,
    resendCooldownRemaining,
    buttonWithLoadingClassName,
    onCodeChange,
    onCodeKeyDown,
    onResend,
    onUseEmailFallback,
    onVerify,
    onStartOver,
}: SignInMfaStepProps) =>
{
    const [alternativeMethodDialogOpen, setAlternativeMethodDialogOpen] = useState(false);
    const styles = useSignInMfaStepStyles();
    const activeSuccessMessage = successMessage || message;
    const codeHint = method === 'EMAIL'
        ? "A verification code has been sent to your email"
        : "Enter the code from your authenticator app";
    const chooseEmail = () =>
    {
        setAlternativeMethodDialogOpen(false);
        onUseEmailFallback();
    };

    return <div id={"sign-in-mfa-step"}>
    {sessionExpired && <DismissibleMessageBar
        id={"sign-in-mfa-expired-message"}
        intent={"warning"}
        resetKey={sessionExpired}>
        <MessageBarBody id={"sign-in-mfa-expired-message-body"}>
            Your sign-in session has expired. Please sign in again.
        </MessageBarBody>
    </DismissibleMessageBar>}
    <Field
        id={"sign-in-otp-field"}
        className={styles.codeField}
        label={"Verification code"}
        validationState={activeSuccessMessage ? "success" : "none"}
        validationMessage={activeSuccessMessage}
        hint={activeSuccessMessage ? undefined : codeHint}>
        <Input
            id={"sign-in-otp-input"}
            value={code}
            maxLength={6}
            autoComplete={"one-time-code"}
            disabled={resending || busy || sessionExpired}
            onChange={onCodeChange}
            onKeyDown={onCodeKeyDown}
        />
    </Field>
    {!sessionExpired && <SignInMfaActionRow
        method={method}
        emailFallbackEnabled={emailFallbackEnabled}
        busy={busy}
        resending={resending}
        resendCooldownRemaining={resendCooldownRemaining}
        buttonWithLoadingClassName={buttonWithLoadingClassName}
        onVerify={onVerify}
        onResend={onResend}
        onUseAnotherMethod={() => setAlternativeMethodDialogOpen(true)}
    />}
    {sessionExpired && <Button
        id={"sign-in-start-over-btn"}
        onClick={onStartOver}
        appearance={"primary"}
        shape={"circular"}>
        Start over
    </Button>}
    <AlternativeMfaMethodDialog
        open={alternativeMethodDialogOpen}
        busy={resending}
        onChooseEmail={chooseEmail}
        onClose={() => setAlternativeMethodDialogOpen(false)}
    />
</div>;
};

export default SignInMfaStep;
