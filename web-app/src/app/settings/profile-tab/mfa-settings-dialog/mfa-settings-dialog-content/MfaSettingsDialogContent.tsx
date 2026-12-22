import {DialogContent, Spinner, Text} from "@fluentui/react-components";
import {AuthenticatorEnrollment, MfaConfiguration, MfaMethod} from "../../../../models/models.tsx";
import MfaConfigurationStep from "../mfa-configuration-step/MfaConfigurationStep.tsx";
import MfaEnrollmentStep from "../mfa-enrollment-step/MfaEnrollmentStep.tsx";
import {useMfaSettingsDialogContentStyles} from "./MfaSettingsDialogContentStyles.tsx";

interface MfaSettingsDialogContentProps
{
    configuration: MfaConfiguration | undefined;
    enrollment: AuthenticatorEnrollment | undefined;
    provider: Exclude<MfaMethod, 'EMAIL'>;
    fallbackEnabled: boolean;
    code: string;
    busy: boolean;
    error: string | undefined;
    onProviderChange: (provider: Exclude<MfaMethod, 'EMAIL'>) => void;
    onFallbackChange: (enabled: boolean) => void;
    onCodeChange: (value: string) => void;
    onSwitchToEmail: () => void;
}

const MfaSettingsDialogContent = ({
    configuration,
    enrollment,
    provider,
    fallbackEnabled,
    code,
    busy,
    error,
    onProviderChange,
    onFallbackChange,
    onCodeChange,
    onSwitchToEmail,
}: MfaSettingsDialogContentProps) =>
{
    const styles = useMfaSettingsDialogContentStyles();

    return <DialogContent
        id={"mfa-settings-dialog-content"}
        className={styles.content}>
        {!configuration && !error && <Spinner
            id={"mfa-settings-loading"}
            label={"Loading security settings"}
        />}
        {configuration && !enrollment && <MfaConfigurationStep
            configuration={configuration}
            provider={provider}
            fallbackEnabled={fallbackEnabled}
            disabled={busy}
            onProviderChange={onProviderChange}
            onFallbackChange={onFallbackChange}
            onSwitchToEmail={onSwitchToEmail}
        />}
        {enrollment && <MfaEnrollmentStep
            enrollment={enrollment}
            code={code}
            emailFallbackEnabled={fallbackEnabled}
            disabled={busy}
            onCodeChange={onCodeChange}
            onFallbackChange={onFallbackChange}
        />}
        {error && <Text
            id={"mfa-settings-error"}
            className={styles.error}>
            {error}
        </Text>}
    </DialogContent>;
};

export default MfaSettingsDialogContent;
