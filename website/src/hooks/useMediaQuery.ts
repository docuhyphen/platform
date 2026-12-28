import {useCallback, useSyncExternalStore} from "react";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function useMediaQuery(query: string): boolean
{
    const subscribe = useCallback((listener: () => void) =>
    {
        const mediaQuery = window.matchMedia(query);
        mediaQuery.addEventListener("change", listener);
        return () => mediaQuery.removeEventListener("change", listener);
    }, [query]);

    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => false,
    );
}
