import type {FluentIcon} from "@fluentui/react-icons";
import type {ReactNode} from "react";
import type {
    CapabilityId,
    CapabilityItem,
    ProcessCatalogItem,
} from "./storyProfileModels.ts";
import type {WorkspaceDemoData} from "./workspaceDemoModels.ts";

export interface CapabilityGridProps
{
    capabilities: readonly CapabilityItem[];
    demo: WorkspaceDemoData;
}

export interface CapabilityCardProps
{
    capability: CapabilityItem;
    demo: WorkspaceDemoData;
    onRead: () => void;
}

export interface ProcessCardProps
{
    process: ProcessCatalogItem;
    isActive: boolean;
    onSelect: () => void;
}

export interface SnippetProps
{
    id: string;
    demo: WorkspaceDemoData;
}

export interface CapabilitySnippetProps extends Omit<SnippetProps, "id">
{
    capabilityId: CapabilityId;
}

export interface FeatureBackdropProps
{
    demo: WorkspaceDemoData;
}

export interface SnippetPanelProps
{
    id: string;
    title?: string;
    status?: string;
    children: ReactNode;
}

export type SkeletonBarSize = "short" | "medium" | "long";

export interface SkeletonBarProps
{
    id: string;
    size: SkeletonBarSize;
    className?: string;
}

export interface ScatteredTool
{
    id: string;
    label: string;
    icon: FluentIcon;
}
