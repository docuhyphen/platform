import {StepUpResult} from "./auth";

export type StepUpMethod = 'INTERNAL_EMAIL_OTP' | 'EXTERNAL_RELOGIN';

export type StepUpMfaType = 'EMAIL' | 'GOOGLE_AUTHENTICATOR' | 'MICROSOFT_AUTHENTICATOR';

export interface StepUpPrompt
{
    method: StepUpMethod;
    action?: string | null;
    message?: string | null;
    provider?: string | null;
    authorizeUrl?: string | null;
    mfaSessionId?: string | null;
    mfaType?: StepUpMfaType;
    emailFallbackEnabled?: boolean;
    submitOtp?: (otp: string) => Promise<boolean>;
    resendOtp?: () => Promise<StepUpResult>;
    continueExternal?: () => Promise<void>;
    cancel: () => void;
}
