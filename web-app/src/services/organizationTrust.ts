import {AxiosError} from "axios";
import apiClient from "./apiClient.ts";
import {ResponseError} from "../app/models/models.tsx";
import {ExternalIdentityResolution, OrganizationDirectoryEntry, OrganizationTrustDecision, OrganizationTrustPolicies, OrganizationTrustPolicyUpdate, OrganizationTrustRelationship, PublishedExchangeGroup} from "./types/organizationTrust";

const responseMessage = (error: unknown): string =>
{
    if (error instanceof AxiosError)
    {
        const response = error.response?.data as ResponseError | undefined;
        return response?.errorMessage || error.message;
    }
    return error instanceof Error ? error.message : "Trusted Organization request failed";
};

const execute = async <T>(request: () => Promise<{data: T}>): Promise<T> =>
{
    try
    {
        return (await request()).data;
    }
    catch (error: unknown)
    {
        throw new Error(responseMessage(error), {cause: error});
    }
};

export const searchOrganizationsForTrust = (query: string): Promise<OrganizationDirectoryEntry[]> =>
    execute(() => apiClient.post("/organization-directory-searches", {query}));

export const fetchTrustRelationships = (): Promise<OrganizationTrustRelationship[]> =>
    execute(() => apiClient.get("/organization-trust-relationships"));

export const fetchTrustPolicies = (relationshipId: string): Promise<OrganizationTrustPolicies> =>
    execute(() => apiClient.get(`/organization-trust-relationships/${relationshipId}/policies`));

export const fetchPublishedExchangeGroups = (organizationId: string): Promise<PublishedExchangeGroup[]> =>
    execute(() => apiClient.get(`/organizations/${organizationId}/published-exchange-groups`));

export const resolveExternalIdentity = (
    organizationId: string,
    email: string,
): Promise<ExternalIdentityResolution> => execute(() => apiClient.post(
    `/organizations/${organizationId}/external-identity-resolutions`,
    {email},
));

export const requestOrganizationTrust = (
    targetOrganizationId: string,
    requestMessage?: string,
): Promise<OrganizationTrustRelationship> => execute(() => apiClient.post(
    "/organization-trust-relationships",
    {targetOrganizationId, requestMessage},
));

export const decideOrganizationTrust = (
    relationship: OrganizationTrustRelationship,
    decision: OrganizationTrustDecision,
    reason?: string,
): Promise<OrganizationTrustRelationship> => execute(() => apiClient.post(
    `/organization-trust-relationships/${relationship.id}/decisions`,
    {decision, reason, expectedVersion: relationship.version},
));

export const withdrawOrganizationTrust = (
    relationship: OrganizationTrustRelationship,
    reason?: string,
): Promise<OrganizationTrustRelationship> => execute(() => apiClient.post(
    `/organization-trust-relationships/${relationship.id}/withdrawals`,
    {reason, expectedVersion: relationship.version},
));

export const suspendOrganizationTrust = (
    relationshipId: string,
    reason: string,
): Promise<OrganizationTrustRelationship> => execute(() => apiClient.post(
    `/organization-trust-relationships/${relationshipId}/suspensions`,
    {reason},
));

export const resumeOrganizationTrust = (
    relationshipId: string,
    suspensionId: string,
): Promise<OrganizationTrustRelationship> => execute(() => apiClient.delete(
    `/organization-trust-relationships/${relationshipId}/suspensions/${suspensionId}`,
));

export const terminateOrganizationTrust = (
    relationship: OrganizationTrustRelationship,
    reason?: string,
): Promise<OrganizationTrustRelationship> => execute(() => apiClient.post(
    `/organization-trust-relationships/${relationship.id}/terminations`,
    {reason, expectedVersion: relationship.version},
));

export const updateOrganizationTrustPolicy = (
    relationshipId: string,
    policyId: string,
    update: OrganizationTrustPolicyUpdate,
): Promise<OrganizationTrustPolicies> => execute(() => apiClient.patch(
    `/organization-trust-relationships/${relationshipId}/policies/${policyId}`,
    update,
));
