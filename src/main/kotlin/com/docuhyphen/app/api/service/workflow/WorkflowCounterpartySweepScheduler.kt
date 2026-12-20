package com.docuhyphen.app.api.service.workflow

import java.util.*

interface WorkflowCounterpartySweepScheduler
{
    fun scheduleCounterpartySweep(resourceType: String, resourceId: UUID)
}
