import {NotificationDto} from "../../app/models/models";

export type RealtimeMessageType =
    | 'PING'
    | 'PONG'
    | 'SUBSCRIBE_EXCHANGE'
    | 'UNSUBSCRIBE_EXCHANGE'
    | 'SESSION_REVOKED'
    | 'SESSION_CREATED'
    | 'SESSION_REMOVED'
    | 'PASSWORD_CHANGED'
    | 'SIGNED_OUT_OTHER_DEVICE'
    | 'NOTIFICATION'
    | 'PRESENCE_UPDATE'
    | 'SHARING_VIEWERS'
    | 'EXCHANGE_DOCUMENT_ADDED'
    | 'EXCHANGE_DOCUMENT_REMOVED'
    | 'EXCHANGE_DOCUMENT_UPDATED'
    | 'DOCUMENT_COMMENT_ADDED'
    | 'EXCHANGE_STATUS_CHANGED'
    | 'EXCHANGE_LIST_CHANGED'
    | 'REALTIME_PROBE'
    | 'ERROR'
    | 'WELCOME';

export interface RealtimeSessionInfo
{
    sessionId: string;
    deviceName?: string;
    ipAddress?: string;
    userAgent?: string;
    createdDate: string;
    lastSeenAt: string;
    expiresAt?: string;
    isCurrent?: boolean;
}

export interface RealtimeMessage
{
    type: RealtimeMessageType;
    exchangeId?: string;
    notification?: NotificationDto;
    userId?: string;
    userSessionId?: string;
    online?: boolean;
    viewerUserIds?: string[];
    reason?: string;
    code?: string;
    message?: string;
    serverTime?: number;
    session?: RealtimeSessionInfo;
    documentId?: string;
    commentId?: string;
    status?: string;
}
