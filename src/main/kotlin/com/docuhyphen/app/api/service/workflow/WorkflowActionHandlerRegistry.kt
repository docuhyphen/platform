package com.docuhyphen.app.api.service.workflow

import jakarta.annotation.PostConstruct
import jakarta.enterprise.context.ApplicationScoped
import jakarta.enterprise.inject.Instance
import jakarta.inject.Inject
import org.slf4j.LoggerFactory

@ApplicationScoped
class WorkflowActionHandlerRegistry @Inject constructor(
    private val actionHandlerBeans: Instance<WorkflowActionHandler>,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowActionHandlerRegistry::class.java)

    private lateinit var actionHandlers: Map<String, WorkflowActionHandler>

    @PostConstruct
    fun buildActionHandlerRegistry()
    {
        actionHandlers = actionHandlerBeans.associate { it.key() to it }
        logger.info("Registered {} workflow action handler(s): {}", actionHandlers.size, actionHandlers.keys)
    }

    fun find(handlerKey: String): WorkflowActionHandler? = actionHandlers[handlerKey]
}
