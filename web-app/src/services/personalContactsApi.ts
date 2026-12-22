import apiClient from './apiClient';
import {requestFailureOf} from './requestFailure';
import {UserContactDto} from "./types/personalContacts";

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

export const searchContacts = (query: string, limit: number = 10): Promise<UserContactDto[]> =>
    executeRequest(() => apiClient.get(`/me/contacts`, {params: {query, limit}}));

export const fetchRecentContacts = (limit: number = 6): Promise<UserContactDto[]> =>
    executeRequest(() => apiClient.get(`/me/contacts/recent`, {params: {limit}}));
