export interface PatchBlueprintStatusRequest
{
    isActive: boolean;
}

export interface PatchBlueprintPublishedRequest
{
    isPublished: boolean;
}

export interface CloneBlueprintRequest
{
    newName?: string;
    targetScope?: 'PERSONAL' | 'ORG';
}

export interface ListBlueprintsParams
{
    scope?: string;
    tag?: string;
    isTemplate?: boolean;
}
