export type OrganizationTrustStatus = "PENDING" | "ACTIVE" | "REJECTED" | "WITHDRAWN" | "EXPIRED" | "ENDED";

export type OrganizationTrustDecision = "ACCEPT" | "REJECT";

export interface OrganizationDirectoryEntry
{
    id: string;
    name: string;
}

export interface OrganizationTrustRelationship
{
    id: string;
    currentOrganizationId: string;
    partnerOrganizationId: string;
    partnerOrganizationName: string;
    partnerOrganizationActive: boolean;
    partnerOrganizationVerified: boolean;
    requestedByCurrentOrganization: boolean;
    status: OrganizationTrustStatus;
    requestMessage?: string;
    requestedAt: number;
    requestExpiresAt: number;
    activatedAt?: number;
    endedAt?: number;
    reviewDueAt?: number;
    version: number;
    effectivelySuspended: boolean;
    suspendedByCurrentOrganization: boolean;
    suspendedByPartner: boolean;
    currentOrganizationSuspensionId?: string;
}

export interface OrganizationTrustPolicy
{
    id: string;
    relationshipId: string;
    policyOwnerOrganizationId: string;
    policyOwnerOrganizationName: string;
    ownedByCurrentOrganization: boolean;
    allowExchangesToPartner: boolean;
    allowExchangesFromPartner: boolean;
    allowPartnerMemberResolution: boolean;
    allowPartnerGroupDiscovery: boolean;
    shareMemberDisplayName: boolean;
    expiresAt?: number;
    reviewDueAt?: number;
    revision: number;
    updatedAt: number;
}

export interface OrganizationTrustPolicies
{
    relationshipId: string;
    policies: OrganizationTrustPolicy[];
}

export interface PublishedExchangeGroup
{
    id: string;
    name: string;
    description?: string;
    organizationId: string;
    iconUrl?: string;
}

export interface ExternalIdentityResolution
{
    id: string;
    organizationId: string;
    organizationName: string;
    displayName?: string | null;
    email: string;
    verifiedAt: number;
    expiresAt: number;
}

export interface OrganizationTrustPolicyUpdate
{
    expectedRevision: number;
    allowExchangesToPartner: boolean;
    allowExchangesFromPartner: boolean;
    allowPartnerMemberResolution: boolean;
    allowPartnerGroupDiscovery: boolean;
    shareMemberDisplayName: boolean;
    expiresAt?: number;
    reviewDueAt?: number;
}
