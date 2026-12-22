import apiClient from './apiClient';
import {requestFailureOf} from './requestFailure';
import {
    AvailableVariablesDto,
    CreateSequenceRequest,
    CreateVariableRequest,
    SequenceDefinitionDto,
    UpdateSequenceRequest,
    UpdateVariableRequest,
    VariableDefinitionDto,
    VariableScope,
} from '../app/models/models';

const executeRequest = async <T>(fn: () => Promise<{ data: T }>): Promise<T> =>
{
    try
    {
        const {data} = await fn();
        return data;
    }
    catch (error: unknown)
    {
        throw requestFailureOf(error);
    }
};

export const getAvailableVariables = (): Promise<AvailableVariablesDto> =>
    executeRequest(() => apiClient.get('/variables/available'));

export const listSequences = (isActive?: boolean): Promise<SequenceDefinitionDto[]> =>
    executeRequest(() => apiClient.get('/sequences', {params: isActive !== undefined ? {isActive} : undefined}));

export const createSequence = (request: CreateSequenceRequest): Promise<SequenceDefinitionDto> =>
    executeRequest(() => apiClient.post('/sequences', request));

export const updateSequence = (id: string, request: UpdateSequenceRequest): Promise<SequenceDefinitionDto> =>
    executeRequest(() => apiClient.patch(`/sequences/${id}`, request));

export const deleteSequence = (id: string): Promise<void> =>
    executeRequest(() => apiClient.delete(`/sequences/${id}`));

export const resetSequenceCounter = (id: string): Promise<SequenceDefinitionDto> =>
    executeRequest(() => apiClient.post(`/sequences/${id}/reset`));

export const listVariables = (scope: VariableScope): Promise<VariableDefinitionDto[]> =>
    executeRequest(() => apiClient.get('/variables', {params: {scope}}));

export const createVariable = (request: CreateVariableRequest): Promise<VariableDefinitionDto> =>
    executeRequest(() => apiClient.post('/variables', request));

export const updateVariable = (id: string, request: UpdateVariableRequest): Promise<VariableDefinitionDto> =>
    executeRequest(() => apiClient.patch(`/variables/${id}`, request));

export const deleteVariable = (id: string): Promise<void> =>
    executeRequest(() => apiClient.delete(`/variables/${id}`));
