import {NotificationDto} from "../../app/models/models";

export interface NotificationPageCursor
{
    timestamp: number;
    id: string;
}

export interface NotificationPage
{
    notifications: NotificationDto[];
    nextCursor?: NotificationPageCursor;
    hasMore: boolean;
    unreadCount: number;
}

export interface NotificationReadReceiptRequest
{
    all?: boolean;
    notificationIds?: string[];
    eventTypes?: string[];
    data?: Record<string, string>;
}

export interface NotificationReadReceiptResponse
{
    readNotificationIds: string[];
    unreadCount: number;
}
