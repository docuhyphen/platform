import type {ReactElement, ReactNode} from "react";

export interface PageHeroProps
{
    idPrefix: string;
    title: string;
    description: string;
    children: ReactNode;
}

export interface ShowcaseFeature
{
    id: string;
    label?: string;
    title: string;
    text: string;
    snippet: ReactElement;
}

export interface FeatureShowcaseProps
{
    id: string;
    title: string;
    layout: "grid" | "rows";
    features: readonly ShowcaseFeature[];
}

export interface QuestionItem
{
    id: string;
    question: string;
    answer: string;
}

export interface QuestionListProps
{
    id: string;
    title: string;
    questions: readonly QuestionItem[];
    children?: ReactNode;
}
