import {Button, mergeClasses, Spinner} from "@fluentui/react-components";
import {MfaMethod} from "../../../../models/models.tsx";
import {useSignInMfaActionRowStyles} from "./SignInMfaActionRowStyles.tsx";

interface SignInMfaActionRowProps
{
    method: MfaMethod;
    emailFallbackEnabled: boolean;
    busy: boolean;
    resending: boolean;
    resendCooldownRemaining: number;
    buttonWithLoadingClassName: string;
    onVerify: () => void;
    onResend: () => void;
    onUseAnotherMethod: () => void;
}

const SignInMfaActionRow = ({
    method,
    emailFallbackEnabled,
    busy,
    resending,
    resendCooldownRemaining,
    buttonWithLoadingClassName,
    onVerify,
    onResend,
    onUseAnotherMethod,
}: SignInMfaActionRowProps) =>
{
    const styles = useSignInMfaActionRowStyles();

    return <div
        id={"sign-in-mfa-action-row"}
        className={styles.actionRow}>
        <Button
            id={"sign-in-verify-code-btn"}
            onClick={onVerify}
            disabled={resending || busy}
            appearance={"primary"}
            className={mergeClasses(buttonWithLoadingClassName)}
            shape={"circular"}>
            {busy && <Spinner
                id={"sign-in-verification-spinner"}
                size={"tiny"}
            />} {busy
            ? "Verifying code"
            : "Verify code"}
        </Button>
        {method === 'EMAIL' && <Button
            id={"sign-in-resend-otp-btn"}
            appearance={"transparent"}
            size={"small"}
            disabled={resending || busy || resendCooldownRemaining > 0}
            shape={"circular"}
            onClick={onResend}
            className={buttonWithLoadingClassName}>
            {resending && <Spinner
                id={"sign-in-resend-spinner"}
                size={"tiny"}
            />} {resendCooldownRemaining > 0
                ? `Resend verification code (${resendCooldownRemaining}s)`
                : "Resend verification code"}
        </Button>}
        {method !== 'EMAIL' && emailFallbackEnabled && <Button
            id={"sign-in-use-another-method-btn"}
            appearance={"subtle"}
            size={"small"}
            disabled={resending || busy}
            shape={"circular"}
            onClick={onUseAnotherMethod}>
            Use another method
        </Button>}
    </div>;
};

export default SignInMfaActionRow;
