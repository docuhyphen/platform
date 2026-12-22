export interface ListCommunicationsParams
{
    scope?: string;
}

export interface PatchCommunicationStatusRequest
{
    isActive: boolean;
}

export interface PatchCommunicationPublishedRequest
{
    isPublished: boolean;
}

export interface PreviewCommunicationRequest
{
    sampleVariables?: Record<string, string>;
}
