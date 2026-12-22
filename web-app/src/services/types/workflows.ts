export interface CreateWorkflowDefinitionRequest
{
    name: string;
    summary?: string;
    triggerEvent: string;
    stepsJson: string;
    generalTags?: string[];
    isActive?: boolean;
    isTemplate?: boolean;
    scope?: 'PERSONAL' | 'ORG' | 'APP';
}

export interface UpdateWorkflowDefinitionRequest
{
    name?: string;
    summary?: string;
    stepsJson?: string;
    generalTags?: string[];
    isActive?: boolean;
}

export interface PatchWorkflowStatusRequest
{
    isActive: boolean;
}

export interface PatchWorkflowPublishedRequest
{
    isPublished: boolean;
}

export interface CloneWorkflowRequest
{
    newName?: string;
}

export interface ListDefinitionsParams
{
    scope?: 'APP' | 'ORG' | 'PERSONAL';
    tag?: string;
    triggerEvent?: string;
    isTemplate?: boolean;
}

export interface ListInstancesParams
{
    status?: string;
    subjectResourceType?: string;
    page?: number;
    pageSize?: number;
}
