import axios from 'axios';
import {attachDpopToAxiosConfig} from './dpop';
import {requestStepUp} from './stepUpBroker';
import {getApiBaseUrl} from './apiBaseUrl.ts';
import {csrfHeaderName, readCsrfToken, requiresCsrfHeader} from './csrfToken.ts';
import {decodeJsonErrorBody} from './jsonErrorBody.ts';

const API_BASE_URL = getApiBaseUrl();

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
});

export const addBearerToHeaderToken = (token: string | null): string =>
{
    return `Bearer ${token}`
}

let authToken: string | null = null;
let activeOrganizationId: string | null = null;
let refreshPromise: Promise<{data: {accessToken?: string}}> | null = null;

interface AuthFailureResponse
{
    reasonCode?: string;
}

const readAuthFailureReason = (error: unknown): string | undefined =>
{
    if (!axios.isAxiosError<AuthFailureResponse>(error)) return undefined;
    const reasonCode = error.response?.data?.reasonCode;
    return typeof reasonCode === 'string' && reasonCode.length > 0 ? reasonCode : undefined;
};

export const setApiClientAuthToken = (token: string | null) =>
{
    authToken = token;
};

export const getApiClientAuthToken = (): string | null => authToken;

export const setApiClientActiveOrganizationId = (orgId: string | null) =>
{
    activeOrganizationId = orgId;
};

export const getApiClientActiveOrganizationId = (): string | null => activeOrganizationId;

apiClient.interceptors.request.use(async (config) =>
    {
        if (authToken)
        {
            config.headers['Authorization'] = `Bearer ${authToken}`;
        }

        if (activeOrganizationId)
        {
            config.headers['X-Active-Organization-Id'] = activeOrganizationId;
        }

        if (requiresCsrfHeader(config.method))
        {
            const csrfToken = readCsrfToken();
            if (csrfToken)
            {
                config.headers[csrfHeaderName] = csrfToken;
            }
        }

        await attachDpopToAxiosConfig(config);

        return config;
    },
    (error) =>
    {
        return Promise.reject(error);
    }
);

apiClient.interceptors.response.use(
    (response) => response,
    async (error) =>
    {
        await decodeJsonErrorBody(error);
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url?.includes('/auth/token/refreshes') &&
            !originalRequest.url?.includes('/auth/sign-in') &&
            !originalRequest.url?.includes('/auth/sign-up')
        )
        {
            originalRequest._retry = true;

            try
            {
                if (!refreshPromise)
                {
                    refreshPromise = apiClient.post('/auth/token/refreshes').finally(() =>
                    {
                        refreshPromise = null;
                    });
                }

                const refreshResponse = await refreshPromise;
                const {accessToken} = refreshResponse.data;

                if (accessToken)
                {
                    setApiClientAuthToken(accessToken);
                    originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;

                    window.dispatchEvent(new CustomEvent('tokens-refreshed', {
                        detail: refreshResponse.data
                    }));

                    return apiClient(originalRequest);
                }
            }
            catch (refreshError)
            {
                const reason = readAuthFailureReason(refreshError) ?? readAuthFailureReason(error);
                window.dispatchEvent(new CustomEvent('auth-session-expired', {
                    detail: reason ? {reason} : undefined,
                }));
                return Promise.reject(refreshError);
            }
        }

        if (
            error.response?.status === 401 &&
            error.response?.data?.reasonCode === 'STEP_UP_REQUIRED' &&
            !originalRequest._stepUpRetry &&
            !originalRequest.url?.includes('/auth/step-up')
        )
        {
            originalRequest._stepUpRetry = true;
            try
            {
                await requestStepUp({
                    action: error.response?.data?.action,
                    message: error.response?.data?.errorMessage,
                });
                return apiClient(originalRequest);
            }
            catch (cancelErr)
            {
                return Promise.reject(cancelErr);
            }
        }

        if (error.response?.status === 403)
        {
            const reasonCode: string = error.response?.data?.reasonCode ?? '';
            const deprovisionReasons = ['ACCOUNT_DEPROVISIONED', 'ORG_MEMBERSHIP_INACTIVE', 'SECURITY_SIGN_OUT'];
            if (deprovisionReasons.includes(reasonCode))
            {
                window.dispatchEvent(new CustomEvent('auth-session-expired', {detail: {reason: reasonCode}}));
            }
        }

        return Promise.reject(error);
    }
);

export default apiClient;
