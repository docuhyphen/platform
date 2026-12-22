export interface StepUpInitiateResponse
{
    method: 'INTERNAL_EMAIL_OTP' | 'EXTERNAL_RELOGIN';
    message: string;
    mfaSessionId?: string;
    provider?: string;
    authorizeUrl?: string;
    mfaType?: 'EMAIL' | 'GOOGLE_AUTHENTICATOR' | 'MICROSOFT_AUTHENTICATOR';
    emailFallbackEnabled?: boolean;
}

export interface StepUpResult
{
    fresh: boolean;
    message: string;
    mfaType?: 'EMAIL' | 'GOOGLE_AUTHENTICATOR' | 'MICROSOFT_AUTHENTICATOR';
    emailFallbackEnabled?: boolean;
}

export interface OrgAuthSessionPolicyEffective
{
    accessTokenExpiryMinutes: number;
    refreshTokenExpiryMinutes: number;
    maxSessionDurationHours: number;
    idleTimeoutMinutes: number;
}

export interface OrgAuthSessionPolicyGuardrails
{
    minAccessTokenExpiryMinutes: number;
    maxAccessTokenExpiryMinutes: number;
    minRefreshTokenExpiryMinutes: number;
    maxRefreshTokenExpiryMinutes: number;
    minSessionMaxDurationHours: number;
    maxSessionMaxDurationHours: number;
    minIdleTimeoutMinutes: number;
    maxIdleTimeoutMinutes: number;
}

export interface OrgAuthSessionPolicyIdp
{
    configId: string;
    provider: string;
    isActive: boolean;
    accessTokenExpiryMinutes?: number | null;
    refreshTokenExpiryMinutes?: number | null;
    maxSessionDurationHours?: number | null;
    idleTimeoutMinutes?: number | null;
}

export interface OrgAuthSessionPolicySettings
{
    organizationId: string;
    effective: OrgAuthSessionPolicyEffective;
    guardrails: OrgAuthSessionPolicyGuardrails;
    idpConfigs: OrgAuthSessionPolicyIdp[];
    hasActiveIdpConfig: boolean;
}

export interface OrgAuthSessionPolicyUpdateRequest
{
    accessTokenExpiryMinutes?: number | null;
    refreshTokenExpiryMinutes?: number | null;
    maxSessionDurationHours?: number | null;
    idleTimeoutMinutes?: number | null;
}
