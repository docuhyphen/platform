import type {ReactNode} from "react";

export interface ContactCardProps
{
    id: string;
    title: string;
    icon: ReactNode;
    description: string;
    email?: string;
}
