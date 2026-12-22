export type RuntimeCommandResult<T> =
    | { outcome: "SAVED"; responseETag: string; data: T }
    | { outcome: "STALE" };

export interface RuntimeCommandOptions
{
    expectedETag: string;
    idempotencyKey: string;
    accessLinkToken?: string;
}
