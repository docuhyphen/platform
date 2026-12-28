import type {ReactElement, ReactNode} from "react";

export interface LinkButtonProps
{
    id: string;
    to: string;
    children?: ReactNode;
    appearance?: "primary" | "outline" | "subtle" | "secondary" | "transparent";
    size?: "small" | "medium" | "large";
    icon?: ReactElement;
    iconPosition?: "before" | "after";
    className?: string;
}
