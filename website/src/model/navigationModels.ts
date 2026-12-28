export type NavigationLink = {
    id: string;
    label: string;
    to: string;
};

export type NavigationGroup = {
    id: string;
    title: string;
    links: readonly NavigationLink[];
};

export interface ActivePathProps
{
    activePath: string;
}

export interface MobileNavigationIndustriesProps extends ActivePathProps
{
    onNavigate: () => void;
}
