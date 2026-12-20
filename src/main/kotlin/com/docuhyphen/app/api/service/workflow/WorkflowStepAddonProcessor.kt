package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.model.workflow.StepAddonSpec
import com.docuhyphen.app.api.model.workflow.WorkflowStepSpec
import com.docuhyphen.app.api.repository.workflow.WorkflowStepDecisionRepository
import com.docuhyphen.app.api.repository.workflow.WorkflowStepInstanceRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import kotlinx.serialization.builtins.MapSerializer
import kotlinx.serialization.builtins.serializer
import org.slf4j.LoggerFactory
import java.sql.Timestamp

@ApplicationScoped
class WorkflowStepAddonProcessor @Inject constructor(
    private val stepRepository: WorkflowStepInstanceRepository,
    private val decisionRepository: WorkflowStepDecisionRepository,
    private val notifier: WorkflowStepNotifier,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowStepAddonProcessor::class.java)

    private val json = WorkflowSpecJson.instance

    fun processAddons(
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        now: Timestamp,
        instance: WorkflowInstance,
    )
    {
        val state = decodeAddonsState(step.addonsStateJson).toMutableMap()
        var stateChanged = false
        val subjectFields = WorkflowSubjectDataCodec.decodeSubjectData(instance.subjectDataJson)

        spec.addons.forEachIndexed { idx, addon ->
            val key = idx.toString()
            val addonState = state[key]?.toMutableMap() ?: mutableMapOf()

            when (addon)
            {
                is StepAddonSpec.ReminderBeforeDue ->
                {
                    if (addonState["fired"] == "true") return@forEachIndexed
                    val dueAt = step.dueAt ?: return@forEachIndexed
                    val minutesRemaining = (dueAt.time - now.time) / 60_000L
                    if (minutesRemaining <= addon.minutesBeforeDue)
                    {
                        notifier.dispatchAddonReminder(addon.recipientRef, addon.communicationId, subjectFields)
                        addonState["fired"] = "true"
                        addonState["firedAt"] = now.time.toString()
                        addonState["fireCount"] = "1"
                        addonState["lastFiredAt"] = now.time.toString()
                        state[key] = addonState
                        stateChanged = true
                        logger.debug("REMINDER_BEFORE_DUE addon {} fired for step {}", idx, step.id)
                    }
                }

                is StepAddonSpec.ReminderIfNoDecision ->
                {
                    if (decisionRepository.countByStepInstanceId(step.id) > 0) return@forEachIndexed
                    val minutesPending = (now.time - step.createdAt.time) / 60_000L
                    if (minutesPending < addon.afterMinutes) return@forEachIndexed

                    val fireCount = addonState["fireCount"]?.toIntOrNull() ?: 0
                    val lastFiredAt = addonState["lastFiredAt"]?.toLongOrNull()

                    val shouldFire = when
                    {
                        fireCount == 0 -> true
                        addon.repeatEveryMinutes != null && lastFiredAt != null ->
                            (now.time - lastFiredAt) / 60_000L >= addon.repeatEveryMinutes

                        else -> false
                    }

                    if (shouldFire)
                    {
                        notifier.dispatchAddonReminder(addon.recipientRef, addon.communicationId, subjectFields)
                        addonState["fired"] = "true"
                        addonState["firedAt"] = addonState["firedAt"] ?: now.time.toString()
                        addonState["fireCount"] = (fireCount + 1).toString()
                        addonState["lastFiredAt"] = now.time.toString()
                        state[key] = addonState
                        stateChanged = true
                        logger.debug(
                            "REMINDER_IF_NO_DECISION addon {} fired (count={}) for step {}",
                            idx,
                            fireCount + 1,
                            step.id
                        )
                    }
                }
            }
        }

        if (stateChanged)
        {
            step.addonsStateJson = encodeAddonsState(state)
            stepRepository.update(step)
        }
    }

    private fun decodeAddonsState(jsonStr: String): Map<String, Map<String, String>>
    {
        if (jsonStr.isBlank() || jsonStr == "{}") return emptyMap()
        return runCatching {
            json.decodeFromString(
                MapSerializer(String.serializer(), MapSerializer(String.serializer(), String.serializer())),
                jsonStr,
            )
        }.getOrDefault(emptyMap())
    }

    private fun encodeAddonsState(state: Map<String, Map<String, String>>): String =
        json.encodeToString(
            MapSerializer(String.serializer(), MapSerializer(String.serializer(), String.serializer())),
            state,
        )
}
