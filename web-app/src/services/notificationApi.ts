import apiClient from './apiClient';
import {NotificationPage, NotificationPageCursor, NotificationReadReceiptRequest, NotificationReadReceiptResponse} from "./types/notifications";

export const fetchNotifications = async (
    limit: number = 20,
    cursor?: NotificationPageCursor,
): Promise<NotificationPage> =>
{
    const response = await apiClient.get<NotificationPage>('/notifications', {
        params: {
            limit,
            beforeTimestamp: cursor?.timestamp,
            beforeId: cursor?.id,
        },
    });
    return response.data;
};

export const createNotificationReadReceipts = async (
    request: NotificationReadReceiptRequest,
): Promise<NotificationReadReceiptResponse> =>
{
    const response = await apiClient.post<NotificationReadReceiptResponse>(
        '/notifications/read-receipts',
        request,
    );
    return response.data;
};
