package com.docuhyphen.app.api.service.workflow

import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import jakarta.transaction.Status
import jakarta.transaction.Synchronization
import jakarta.transaction.TransactionSynchronizationRegistry
import org.slf4j.LoggerFactory
import java.util.*

@ApplicationScoped
class AfterCommitWorkflowCounterpartySweepScheduler @Inject constructor(
    private val transactionSynchronizationRegistry: TransactionSynchronizationRegistry,
    private val counterpartyClearance: WorkflowCounterpartyClearance,
) : WorkflowCounterpartySweepScheduler
{
    private val logger = LoggerFactory.getLogger(AfterCommitWorkflowCounterpartySweepScheduler::class.java)

    override fun scheduleCounterpartySweep(resourceType: String, resourceId: UUID)
    {
        transactionSynchronizationRegistry.registerInterposedSynchronization(object : Synchronization
        {
            override fun beforeCompletion() = Unit

            override fun afterCompletion(status: Int)
            {
                if (status != Status.STATUS_COMMITTED) return
                runCatching { counterpartyClearance.unblockWaitingCounterpartySteps(resourceType, resourceId) }
                    .onFailure { e ->
                        logger.warn(
                            "Counterparty unblock sweep failed for subject {}/{}: {}",
                            resourceType,
                            resourceId,
                            e.message,
                        )
                    }
            }
        })
    }
}
