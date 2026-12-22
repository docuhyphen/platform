import apiClient from './apiClient';
import {requestFailureOf} from './requestFailure';
import {
    BlueprintDefinitionDto,
    BlueprintDefinitionSummaryDto,
    CreateBlueprintRequest,
    UpdateBlueprintRequest,
} from '../app/models/models';
import {CloneBlueprintRequest, ListBlueprintsParams, PatchBlueprintPublishedRequest, PatchBlueprintStatusRequest} from "./types/blueprints";

const executeRequest = async <T>(fn: () => Promise<{ data: T }>): Promise<T> =>
{
    try
    {
        const { data } = await fn();
        return data;
    }
    catch (error: unknown)
    {
        throw requestFailureOf(error);
    }
};

export const listBlueprints = (
    params?: ListBlueprintsParams,
): Promise<BlueprintDefinitionSummaryDto[]> =>
    executeRequest(() => apiClient.get('/blueprints', { params }));

export const getBlueprint = (id: string): Promise<BlueprintDefinitionDto> =>
    executeRequest(() => apiClient.get(`/blueprints/${id}`));

export const createBlueprint = (
    request: CreateBlueprintRequest,
): Promise<BlueprintDefinitionDto> =>
    executeRequest(() => apiClient.post('/blueprints', request));

export const updateBlueprint = (
    id: string,
    request: UpdateBlueprintRequest,
): Promise<BlueprintDefinitionDto> =>
    executeRequest(() => apiClient.patch(`/blueprints/${id}`, request));

export const patchBlueprintStatus = (
    id: string,
    request: PatchBlueprintStatusRequest,
): Promise<BlueprintDefinitionDto> =>
    executeRequest(() => apiClient.patch(`/blueprints/${id}/status`, request));

export const patchBlueprintPublished = (
    id: string,
    request: PatchBlueprintPublishedRequest,
): Promise<BlueprintDefinitionDto> =>
    executeRequest(() => apiClient.patch(`/blueprints/${id}/published`, request));

export const deleteBlueprint = (id: string): Promise<void> =>
    executeRequest(() => apiClient.delete(`/blueprints/${id}`));

export const cloneBlueprint = (
    id: string,
    request: CloneBlueprintRequest,
): Promise<BlueprintDefinitionDto> =>
    executeRequest(() => apiClient.post(`/blueprints/${id}/clone`, request));
