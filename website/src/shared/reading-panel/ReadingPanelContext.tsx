import {useCallback, useMemo, useState} from "react";
import type {PropsWithChildren} from "react";
import type {ReadingEntry, ReadingPanelContextValue, ReadingSession} from "../../model/readingPanelModels.ts";
import {ReadingPanel} from "./ReadingPanel.tsx";
import {ReadingPanelContext} from "./useReadingPanel.ts";

export function ReadingPanelProvider({children}: PropsWithChildren)
{
    const [session, setSession] = useState<ReadingSession | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const openReading = useCallback((entries: readonly ReadingEntry[], index: number) =>
    {
        setSession({entries, index});
        setIsOpen(true);
    }, []);
    const changeIndex = useCallback((index: number) =>
    {
        setSession((current) => current && {...current, index});
    }, []);
    const value = useMemo<ReadingPanelContextValue>(() => ({openReading}), [openReading]);

    return (
        <ReadingPanelContext.Provider value={value}>
            {children}
            <ReadingPanel
                session={session}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                onIndexChange={changeIndex}
            />
        </ReadingPanelContext.Provider>
    );
}
