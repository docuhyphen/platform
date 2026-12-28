import {useCallback, useEffect, useMemo, useSyncExternalStore} from "react";
import type {PropsWithChildren} from "react";
import {useMatch, useNavigate} from "react-router-dom";
import {
    DEFAULT_INDUSTRY_SLUG,
    getStoredIndustry,
    INDUSTRY_PAGES_ENABLED,
    isIndustryPageSlug,
    migrateStoredIndustry,
    setStoredIndustry,
    subscribeToStoredIndustry,
} from "../landing/industryOptions.ts";
import {storyProfileCatalog} from "../landing/story-catalog/storyProfileCatalog.ts";
import type {StoryProfileContextValue, StoryProfileSlug} from "../model/storyProfileModels.ts";
import {StoryProfileContext} from "./useStoryProfile.ts";

export function StoryProfileProvider({children}: PropsWithChildren)
{
    const navigate = useNavigate();
    const industryMatch = useMatch("/industries/:industry");
    const routeIndustry = industryMatch?.params.industry;
    const routeProfileSlug = INDUSTRY_PAGES_ENABLED && isIndustryPageSlug(routeIndustry) ? routeIndustry : null;
    const storedProfileSlug = useSyncExternalStore(
        subscribeToStoredIndustry,
        getStoredIndustry,
        () => DEFAULT_INDUSTRY_SLUG,
    );
    const activeProfileSlug = routeProfileSlug ?? storedProfileSlug;

    useEffect(() =>
    {
        migrateStoredIndustry();
        if (routeProfileSlug) setStoredIndustry(routeProfileSlug);
    }, [routeProfileSlug]);

    const selectProfile = useCallback((slug: StoryProfileSlug) =>
    {
        setStoredIndustry(slug);
        if (!routeProfileSlug || slug === routeProfileSlug) return;
        navigate(isIndustryPageSlug(slug) ? `/industries/${slug}` : "/");
    }, [navigate, routeProfileSlug]);

    const value = useMemo<StoryProfileContextValue>(() => ({
        activeProfileSlug,
        activeProfile: storyProfileCatalog[activeProfileSlug],
        selectProfile,
    }), [activeProfileSlug, selectProfile]);

    return (
        <StoryProfileContext.Provider value={value}>
            {children}
        </StoryProfileContext.Provider>
    );
}
