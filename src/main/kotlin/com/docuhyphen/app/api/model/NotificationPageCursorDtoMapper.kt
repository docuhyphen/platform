package com.docuhyphen.app.api.model

import com.docuhyphen.app.api.model.dto.NotificationPageCursorDto
import com.docuhyphen.app.api.model.entity.InAppNotification

object NotificationPageCursorDtoMapper
{
    fun toDto(notification: InAppNotification): NotificationPageCursorDto =
        NotificationPageCursorDto(
            timestamp = notification.createdAt.time,
            id = notification.id.toString(),
        )
}
