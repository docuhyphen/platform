export type InformationRequestClockChangePath = "pauses" | "resumptions" | "extensions";

export interface InformationRequestAuditSearch
{
    requestId?: string;
    eventClass?: string;
    eventType?: string;
    actorId?: string;
    occurredAfter?: string;
    occurredBefore?: string;
    limit: number;
    offset: number;
}
