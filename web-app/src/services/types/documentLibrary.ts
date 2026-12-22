export interface PatchDocumentLibraryStatusRequest
{
    isActive: boolean;
}

export interface PatchDocumentLibraryPublishedRequest
{
    isPublished: boolean;
}

export interface CloneDocumentLibraryEntryRequest
{
    newName?: string;
    targetScope?: 'PERSONAL' | 'ORG';
}

export interface ListDocumentLibraryParams
{
    scope?: string;
    tag?: string;
}
