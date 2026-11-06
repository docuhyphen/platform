import {describe, expect, it} from "vitest";
import {resolvePlanFeatureAvailability} from "../../../hooks/subscription/usePlanFeature.ts";
import {
    EffectiveSubscriptionDto,
    PlanCode,
    PlanFeature,
    SubscriptionEnforcementMode,
    SubscriptionOwnerType,
    SubscriptionStatus,
} from "../../models/models.tsx";
import {resolveInformationRequestAvailability} from "./useInformationRequestAvailability.ts";

const subscription = (
    ownerType: SubscriptionOwnerType,
    features: PlanFeature[],
    enforcementMode: SubscriptionEnforcementMode = SubscriptionEnforcementMode.ENFORCE,
): EffectiveSubscriptionDto => ({
    planCode: ownerType === SubscriptionOwnerType.ORGANIZATION ? PlanCode.BUSINESS : PlanCode.FREE,
    ownerType,
    ownerId: "owner-1",
    status: SubscriptionStatus.ACTIVE,
    features,
    limits: {seatsArePurchased: ownerType === SubscriptionOwnerType.ORGANIZATION},
    usage: {},
    allowsMutations: true,
    enforcementMode,
});

const availabilityOf = (activeOrganizationId: string | null, current: EffectiveSubscriptionDto | null) =>
    resolveInformationRequestAvailability(
        activeOrganizationId,
        resolvePlanFeatureAvailability(PlanFeature.INFORMATION_REQUESTS, current),
    );

describe("resolveInformationRequestAvailability", () =>
{
    it("turns everything off in an organization workspace whose plan leaves Information Requests out", () =>
    {
        expect(availabilityOf("organization-a", subscription(SubscriptionOwnerType.ORGANIZATION, [])))
            .toEqual({known: true, ownerEnabled: false, workspaceEnabled: false});
    });

    it("keeps an organization workspace whose plan includes Information Requests fully on", () =>
    {
        expect(availabilityOf(
            "organization-a",
            subscription(SubscriptionOwnerType.ORGANIZATION, [PlanFeature.INFORMATION_REQUESTS]),
        )).toEqual({known: true, ownerEnabled: true, workspaceEnabled: true});
    });

    it("keeps a personal workspace open to work shared with the person while their own plan has none", () =>
    {
        expect(availabilityOf(null, subscription(SubscriptionOwnerType.USER, [])))
            .toEqual({known: true, ownerEnabled: false, workspaceEnabled: true});
    });

    it("turns nothing off while enforcement only reports", () =>
    {
        expect(availabilityOf(
            "organization-a",
            subscription(SubscriptionOwnerType.ORGANIZATION, [], SubscriptionEnforcementMode.REPORT_ONLY),
        )).toEqual({known: true, ownerEnabled: true, workspaceEnabled: true});
    });

    it("offers no owner work and turns no workspace off while the subscription is unknown", () =>
    {
        expect(availabilityOf("organization-a", null))
            .toEqual({known: false, ownerEnabled: false, workspaceEnabled: true});
    });
});
