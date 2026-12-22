export interface AuditCursorParams
{
    cursorOccurredAt?: string;
    cursorEventId?: string;
    limit?: number;
}

export interface AuditEventSearchParams extends AuditCursorParams
{
    categories?: string[];
    occurredAfter?: string;
    occurredBefore?: string;
}
