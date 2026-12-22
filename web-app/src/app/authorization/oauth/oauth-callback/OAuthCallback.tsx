import React, {useEffect, useState} from 'react';
import {useNavigate, useSearchParams} from 'react-router-dom';
import {useAuth} from '../../../../context/AuthContext.tsx';
import {setApiClientAuthToken} from '../../../../services/apiClient.ts';
import {fetchAppUser, fetchAppUserPersonOrganization} from '../../../../services/appUserApi.ts';
import {Button, MessageBarBody, Spinner, Text} from "@fluentui/react-components";
import {useOAuthCallbackStyles} from "./OAuthCallbackStyles.tsx";
import {exchangeOAuthTokenHandoff} from "../../../../services/authApi.ts";
import {resolveOAuthErrorMessage} from "../../../../utils/oauthErrorUtils.ts";
import DismissibleMessageBar from "../../../components/dismissible-message-bar/DismissibleMessageBar.tsx";

const ERROR_MESSAGES: Record<string, string> = {
    ACCOUNT_DEPROVISIONED: "Your account has been deprovisioned. Please contact your administrator.",
    ORG_MEMBERSHIP_INACTIVE: "Your organization membership is no longer active.",
    USER_CAP_EXCEEDED: "Your organization has reached its user limit. Please contact your administrator.",
    CSRF_VALIDATION_FAILED: "Security validation failed. Please try signing in again.",
    OIDC_VALIDATION_FAILED: "Identity verification failed. Please try again or contact support.",
    OAUTH_STATE_INVALID: "Sign-in session expired or was tampered with. Please try again.",
    SECURITY_SIGN_OUT: "You were signed out for security reasons. Please sign in again.",
};

const OAuthCallback: React.FC = () =>
{
    const [searchParams] = useSearchParams();
    const {setAccessToken, setIdToken, setAppUser, setAppUserPersonOrganization} = useAuth();
    const navigate = useNavigate();
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const styles = useOAuthCallbackStyles();

    useEffect(() =>
    {
        const processCallback = async () =>
        {
            const errorCode = searchParams.get('errorCode');

            if (errorCode)
            {
                const knownMessage = ERROR_MESSAGES[errorCode.toUpperCase()];
                setErrorMessage(knownMessage ?? resolveOAuthErrorMessage(errorCode));
                return;
            }

            const code = searchParams.get('code');

            if (!code)
            {
                setErrorMessage("OAuth sign-in did not complete. Please try again.");
                return;
            }

            let exchange;
            try
            {
                exchange = await exchangeOAuthTokenHandoff(code);
            }
            catch
            {
                setErrorMessage("OAuth sign-in expired or was already completed. Please try again.");
                return;
            }

            const {accessToken, idToken, isNewUser} = exchange;

            setAccessToken(accessToken);
            setIdToken(idToken);
            setApiClientAuthToken(accessToken);

            if (isNewUser)
            {
                navigate('/onboarding/individual');
                return;
            }

            try
            {
                const appUser = await fetchAppUser(accessToken);
                setAppUser(appUser);

                if (appUser && appUser.person)
                {
                    try
                    {
                        const org = await fetchAppUserPersonOrganization(appUser.id, appUser.person?.id, accessToken);
                        setAppUserPersonOrganization(org);
                    }
                    catch
                    {
                    }
                    navigate('/exchanges');
                }
                else
                {
                    navigate('/onboarding/individual');
                }
            }
            catch
            {
                navigate('/onboarding/individual');
            }
        };

        processCallback();
    }, []);

    if (errorMessage)
    {
        return (
            <div
                id={"oauth-callback-error-container"}
                className={styles.oauthCallbackContainer}>
                <DismissibleMessageBar
                    id={"oauth-callback-error-message"}
                    intent="error"
                    className={styles.oauthMessageBar}
                    resetKey={errorMessage}>
                    <MessageBarBody id={"oauth-callback-error-message-body"}>
                        {errorMessage}
                    </MessageBarBody>
                </DismissibleMessageBar>
                <Button
                    id={"oauth-callback-back-to-sign-in-btn"}
                    appearance="primary"
                    shape={"circular"}
                    onClick={() => navigate('/sign-in')}>
                    Back to sign in
                </Button>
            </div>
        );
    }

    return (
        <div
            id={"oauth-callback-progress-container"}
            className={styles.oauthSpinnerContainer}>
            <Spinner
                id={"oauth-callback-spinner"}
                size="large"/>
            <Text
                id={"oauth-callback-progress-text"}
                size={400}>
                Completing sign-in...
            </Text>
        </div>
    );
};

export default OAuthCallback;
