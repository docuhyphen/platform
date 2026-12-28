import {createContext, useContext} from "react";
import type {StoryProfileContextValue} from "../model/storyProfileModels.ts";

export const StoryProfileContext = createContext<StoryProfileContextValue | null>(null);

export function useStoryProfile(): StoryProfileContextValue
{
    const value = useContext(StoryProfileContext);
    if (!value) throw new Error("useStoryProfile must be used within StoryProfileProvider");
    return value;
}
