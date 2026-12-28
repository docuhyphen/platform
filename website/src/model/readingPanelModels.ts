export interface ReadingEntry
{
    id: string;
    readingHeading: string;
    readingParagraphs: readonly string[];
    takeaway?: string;
}

export interface ReadingPanelContextValue
{
    openReading: (entries: readonly ReadingEntry[], index: number) => void;
}

export interface ReadingSession
{
    entries: readonly ReadingEntry[];
    index: number;
}

export interface ReadingPanelProps
{
    session: ReadingSession | null;
    isOpen: boolean;
    onClose: () => void;
    onIndexChange: (index: number) => void;
}

export interface ReadingPanelNavigationProps
{
    index: number;
    total: number;
    onIndexChange: (index: number) => void;
}
