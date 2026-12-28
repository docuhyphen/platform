import {createContext, useContext} from "react";
import type {ReadingPanelContextValue} from "../../model/readingPanelModels.ts";

export const ReadingPanelContext = createContext<ReadingPanelContextValue | null>(null);

export function useReadingPanel(): ReadingPanelContextValue
{
    const value = useContext(ReadingPanelContext);
    if (!value) throw new Error("useReadingPanel must be used within ReadingPanelProvider");
    return value;
}
