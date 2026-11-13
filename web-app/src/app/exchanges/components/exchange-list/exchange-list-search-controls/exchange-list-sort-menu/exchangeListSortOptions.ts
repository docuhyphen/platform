export interface ExchangeListSortOption
{
    id: string;
    field: string;
    label: string;
}

export const EXCHANGE_LIST_SORT_OPTIONS: ExchangeListSortOption[] = [
    {id: "exchange-list-sort-created-date", field: "createdDate", label: "Date created"},
    {id: "exchange-list-sort-exchange-name", field: "name", label: "Exchange name"},
    {id: "exchange-list-sort-last-activity", field: "lastActivity", label: "Last activity"},
];

export const getSortDescription = (field: string, direction: string): string =>
{
    switch (field)
    {
        case "createdDate":
            return direction === "DESC" ? "Date created (newest first)" : "Date created (oldest first)";
        case "name":
            return direction === "DESC" ? "Exchange name (Z to A)" : "Exchange name (A to Z)";
        case "lastActivity":
            return direction === "DESC" ? "Last activity (most recent first)" : "Last activity (oldest first)";
        default:
            return `${field} (${direction})`;
    }
};

export const getNextSortDirection = (field: string, sortBy: string, sortDirection: string): string =>
    sortBy === field && sortDirection === "DESC" ? "ASC" : "DESC";
