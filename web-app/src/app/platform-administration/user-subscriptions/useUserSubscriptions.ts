import {useCallback, useEffect, useState} from "react";
import {
    convertPlatformUserSubscriptionTrial,
    endPlatformUserSubscriptionTrial,
    extendPlatformUserSubscriptionTrial,
    fetchPlatformUserFeatureEntitlements,
    fetchPlatformUserSubscriptions,
    startPlatformUserSubscriptionTrial,
    updatePlatformUserFeatureEntitlements,
    updatePlatformUserSubscription,
} from "../../../services/platformUserSubscriptionApi.ts";
import {PlatformApiError} from "../../../services/types/platformOrganizations.ts";
import {PlatformFeatureEntitlement} from "../../../services/types/platformFeatureEntitlements.ts";
import {
    PlatformUserSubscriptionPolicy,
    PlatformUserSubscriptionPolicyRequest
} from "../../../services/types/platformUserSubscriptions.ts";

const PAGE_SIZE = 25;

export const useUserSubscriptions = () =>
{
    const [items, setItems] = useState<PlatformUserSubscriptionPolicy[]>([]);
    const [query, setQuery] = useState("");
    const [offset, setOffset] = useState(0);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const load = useCallback(async () =>
    {
        setLoading(true);
        setError(null);
        try
        {
            const result = await fetchPlatformUserSubscriptions(query.trim(), PAGE_SIZE, offset);
            setItems(result.items);
            setTotal(result.total);
        }
        catch (loadError: unknown)
        {
            setError((loadError as PlatformApiError).errorMessage || "Failed to load user subscriptions.");
        }
        finally
        {
            setLoading(false);
        }
    }, [offset, query]);

    useEffect(() => void load(), [load]);

    const save = async (user: PlatformUserSubscriptionPolicy, request: PlatformUserSubscriptionPolicyRequest) =>
    {
        await updatePlatformUserSubscription(user.appUserId, request);
        await load();
    };

    const loadFeatureOverrides = useCallback(async (user: PlatformUserSubscriptionPolicy) =>
        (await fetchPlatformUserFeatureEntitlements(user.appUserId)).entitlements, []);

    const saveFeatureOverrides = async (
        user: PlatformUserSubscriptionPolicy,
        overrides: PlatformFeatureEntitlement[],
        changeReason: string,
    ) => {
        await updatePlatformUserFeatureEntitlements(user.appUserId, {entitlements: overrides, changeReason});
    };

    const startTrial = async (
        user: PlatformUserSubscriptionPolicy,
        durationDays: number,
        reason: string,
    ) =>
    {
        await startPlatformUserSubscriptionTrial(user.appUserId, {
            planCode: "PERSONAL",
            durationDays,
            reason,
        });
        await load();
    };

    const extendTrial = async (
        user: PlatformUserSubscriptionPolicy,
        currentPeriodEnd: string,
        reason: string,
    ) =>
    {
        await extendPlatformUserSubscriptionTrial(user.appUserId, {currentPeriodEnd, reason});
        await load();
    };

    const endTrial = async (user: PlatformUserSubscriptionPolicy, reason: string) =>
    {
        await endPlatformUserSubscriptionTrial(user.appUserId, {reason});
        await load();
    };

    const convertTrial = async (
        user: PlatformUserSubscriptionPolicy,
        billingFrequency: "MONTHLY" | "ANNUAL",
        currentPeriodEnd: string,
        reason: string,
    ) =>
    {
        await convertPlatformUserSubscriptionTrial(user.appUserId, {
            billingFrequency,
            currentPeriodEnd,
            reason,
        });
        await load();
    };

    return {
        items, query, offset, total, loading, error,
        pageSize: PAGE_SIZE,
        setQuery: (value: string) => {
            setQuery(value);
            setOffset(0);
        },
        setOffset,
        save,
        loadFeatureOverrides,
        saveFeatureOverrides,
        startTrial,
        extendTrial,
        endTrial,
        convertTrial,
    };
};
