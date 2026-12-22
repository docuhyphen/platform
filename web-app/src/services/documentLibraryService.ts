import apiClient from './apiClient';
import {requestFailureOf} from './requestFailure';
import {
    CreateDocumentLibraryEntryRequest,
    DocumentLibraryEntryDto,
    DocumentLibraryEntrySummaryDto,
    UpdateDocumentLibraryEntryRequest,
} from '../app/models/models';
import {CloneDocumentLibraryEntryRequest, ListDocumentLibraryParams, PatchDocumentLibraryPublishedRequest, PatchDocumentLibraryStatusRequest} from "./types/documentLibrary";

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

export const listDocumentLibraryEntries = (
    params?: ListDocumentLibraryParams,
): Promise<DocumentLibraryEntrySummaryDto[]> =>
    executeRequest(() => apiClient.get('/document-library-entries', { params }));

export const getDocumentLibraryEntry = (id: string): Promise<DocumentLibraryEntryDto> =>
    executeRequest(() => apiClient.get(`/document-library-entries/${id}`));

export const createDocumentLibraryEntry = (
    request: CreateDocumentLibraryEntryRequest,
): Promise<DocumentLibraryEntryDto> =>
    executeRequest(() => apiClient.post('/document-library-entries', request));

export const updateDocumentLibraryEntry = (
    id: string,
    request: UpdateDocumentLibraryEntryRequest,
): Promise<DocumentLibraryEntryDto> =>
    executeRequest(() => apiClient.patch(`/document-library-entries/${id}`, request));

export const patchDocumentLibraryEntryStatus = (
    id: string,
    request: PatchDocumentLibraryStatusRequest,
): Promise<DocumentLibraryEntryDto> =>
    executeRequest(() => apiClient.patch(`/document-library-entries/${id}/status`, request));

export const patchDocumentLibraryEntryPublished = (
    id: string,
    request: PatchDocumentLibraryPublishedRequest,
): Promise<DocumentLibraryEntryDto> =>
    executeRequest(() => apiClient.patch(`/document-library-entries/${id}/published`, request));

export const deleteDocumentLibraryEntry = (id: string): Promise<void> =>
    executeRequest(() => apiClient.delete(`/document-library-entries/${id}`));

export const cloneDocumentLibraryEntry = (
    id: string,
    request: CloneDocumentLibraryEntryRequest,
): Promise<DocumentLibraryEntryDto> =>
    executeRequest(() => apiClient.post(`/document-library-entries/${id}/clone`, request));

export const uploadDocumentLibraryFile = (
    id: string,
    file: File,
    extension: string,
): Promise<DocumentLibraryEntryDto> =>
{
    const formData = new FormData();
    formData.append('file', file);
    formData.append('extension', extension);
    return executeRequest(() =>
        apiClient.post(`/document-library-entries/${id}/file`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }),
    );
};

export const downloadDocumentLibraryFile = async (id: string, fileName: string): Promise<void> =>
{
    const response = await apiClient.get(`/document-library-entries/${id}/file`, {
        responseType: 'blob',
    });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
};
