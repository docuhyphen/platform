import {useAuth} from "../../../context/AuthContext.tsx";
import {PlanFeatureAvailability, usePlanFeature} from "../../../hooks/subscription/usePlanFeature.ts";
import {PlanFeature} from "../../models/models.tsx";

export interface InformationRequestAvailability
{
    known: boolean;
    ownerEnabled: boolean;
    workspaceEnabled: boolean;
}

export type InformationRequestAvailabilityGate = "ownerEnabled" | "workspaceEnabled";

export const resolveInformationRequestAvailability = (
    activeOrganizationId: string | null | undefined,
    feature: PlanFeatureAvailability,
): InformationRequestAvailability =>
{
    const turnedOff = feature.isKnown && !feature.isDiscoverable;
    return {
        known: feature.isKnown,
        ownerEnabled: feature.isDiscoverable,
        workspaceEnabled: !(Boolean(activeOrganizationId) && turnedOff),
    };
};

export const useInformationRequestAvailability = (): InformationRequestAvailability =>
{
    const {currentSession} = useAuth();
    return resolveInformationRequestAvailability(
        currentSession?.activeOrganizationId,
        usePlanFeature(PlanFeature.INFORMATION_REQUESTS),
    );
};
