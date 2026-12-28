import type {ReactNode} from "react";

export interface ScenePoint
{
    x: number;
    y: number;
    z: number;
}

export interface ScreenPoint
{
    x: number;
    y: number;
}

export type ScenePlane = "floor" | "wall";

export type SceneRange = readonly [number, number];

export interface SolidLayer
{
    depth: number;
    inset: number;
    progress: number;
}

export interface SoftShadowProps
{
    id: string;
    origin: SceneRange;
    size: SceneRange;
    depth: number;
    radius: number;
}

export type SolidTone = "porcelain" | "brand" | "belt" | "azure" | "ocean" | "paper";

export interface SolidToneColors
{
    face: string;
    left: string;
    edge: string;
    right: string;
    rim: string;
}

export interface SoftSolidProps
{
    id: string;
    plane: ScenePlane;
    origin: SceneRange;
    size: SceneRange;
    depth: SceneRange;
    radius: number;
    tone: SolidTone;
    children?: ReactNode;
}

export type PageArtworkKind = "summary" | "certificate" | "identity";

export interface PageArtworkProps
{
    id: string;
    kind: PageArtworkKind;
    title: string;
}

export interface DocumentPageProps extends PageArtworkProps
{
    children?: ReactNode;
}

export interface TravellingPagesProps
{
    titles: readonly [string, string];
}

export interface RecordFolderFrontProps
{
    code: string;
}

export interface ArtworkProps
{
    id: string;
}

export interface TextLinesProps extends ArtworkProps
{
    x: number;
    y: number;
    widths: readonly number[];
    spacing?: number;
}

export type DecisionOutcome = "accepted" | "returned" | "declined";

export interface DecisionMark
{
    fill: string;
    path: string;
}

export interface DecisionSealProps
{
    id: string;
    outcome: DecisionOutcome;
}
