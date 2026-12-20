package com.docuhyphen.app.api.service.workflow

import com.docuhyphen.app.api.model.entity.PrincipalKind
import com.docuhyphen.app.api.model.entity.WorkflowInstance
import com.docuhyphen.app.api.model.entity.WorkflowStepInstance
import com.docuhyphen.app.api.model.variable.VariableResolutionContext
import com.docuhyphen.app.api.model.workflow.AssigneeSpec
import com.docuhyphen.app.api.model.workflow.WorkflowStepSpec
import com.docuhyphen.app.api.repository.workflow.WorkflowStepAssigneeRepository
import com.docuhyphen.app.api.service.communication.AppNotificationService
import com.docuhyphen.app.api.service.communication.CommunicationResolver
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.MarkdownRenderer
import com.docuhyphen.app.api.service.communication.templates.EmailTemplateRenderer
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.user.AppUserLookupService
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import org.eclipse.microprofile.config.inject.ConfigProperty
import org.slf4j.LoggerFactory
import java.sql.Timestamp

@ApplicationScoped
class WorkflowStepNotifier @Inject constructor(
    private val assigneeRepository: WorkflowStepAssigneeRepository,
    private val assigneeResolver: WorkflowAssigneeResolver,
    private val appUserLookupService: AppUserLookupService,
    private val organizationLookupService: OrganizationLookupService,
    private val communicationResolver: CommunicationResolver,
    private val markdownRenderer: MarkdownRenderer,
    private val emailTemplateRenderer: EmailTemplateRenderer,
    private val emailService: EmailService,
    private val appNotificationService: AppNotificationService,
    @ConfigProperty(name = "app.url", defaultValue = "https://app.docuhyphen.com") private val appUrl: String,
    @ConfigProperty(name = "app.name", defaultValue = "DocuHyphen") private val appName: String,
)
{
    private val logger = LoggerFactory.getLogger(WorkflowStepNotifier::class.java)

    fun notifyAssignees(
        instance: WorkflowInstance,
        step: WorkflowStepInstance,
        spec: WorkflowStepSpec,
        now: Timestamp,
    )
    {
        val assignees = assigneeRepository.findAllByStepInstanceId(step.id)
        val subjectData = WorkflowSubjectDataCodec.decodeSubjectData(instance.subjectDataJson)

        var renderedSubject: String? = null
        var renderedBody: String? = null

        if (spec.communicationId != null)
        {
            val contextUser = instance.initiatedByAppUserId?.let { appUserLookupService.findById(it) }
            val contextOrg = instance.organizationId?.let { organizationLookupService.findById(it) }
            if (contextUser != null)
            {
                val ctx = VariableResolutionContext(
                    user = contextUser,
                    organization = contextOrg,
                    timestamp = now.toInstant(),
                )
                val rendered = runCatching {
                    communicationResolver.resolve(spec.communicationId, subjectData, ctx)
                }.getOrNull()
                renderedSubject = rendered?.subject
                renderedBody = rendered?.body
            }
        }

        val subject = renderedSubject ?: "Workflow Notification"
        val plainBody = renderedBody ?: "You have a notification from a workflow on DocuHyphen."

        for (a in assignees)
        {
            if (a.principalKind == PrincipalKind.USER)
            {
                val uid = a.principalId
                val user = appUserLookupService.findById(uid)
                if (user != null)
                {
                    appNotificationService.sendNotification(uid.toString(), subject, plainBody)
                    try
                    {
                        if (renderedBody != null)
                        {
                            val html = markdownRenderer.toHtml(renderedBody)
                            val wrappedHtml = runCatching {
                                emailTemplateRenderer.render(
                                    "communication-wrapper.ftl",
                                    mapOf(
                                        "appName" to appName,
                                        "appUrl" to appUrl,
                                        "htmlBody" to html,
                                        "emailTitle" to subject,
                                    )
                                )
                            }.getOrElse { html }
                            emailService.sendEmail(user.email, subject, wrappedHtml, useHtml = true)
                        }
                        else
                        {
                            emailService.sendEmail(user.email, subject, plainBody)
                        }
                    }
                    catch (e: Exception)
                    {
                        logger.warn("Email notification failed for {}: {}", user.email, e.message)
                    }
                }
            }
        }
    }

    fun dispatchAddonReminder(
        recipientRef: AssigneeSpec,
        communicationId: String?,
        subjectFields: Map<String, String>,
    )
    {
        val resolved = assigneeResolver.resolveOne(recipientRef, subjectFields)
        val subject = "Reminder: Action Required"
        val body = communicationId ?: "A reminder: your decision is still pending on a workflow step."
        for (p in resolved)
        {
            if (p.kind == PrincipalKind.USER)
            {
                appNotificationService.sendNotification(p.id.toString(), subject, body)
                val user = appUserLookupService.findById(p.id)
                if (user != null)
                {
                    try
                    {
                        emailService.sendEmail(user.email, subject, body)
                    }
                    catch (e: Exception)
                    {
                        logger.warn("Reminder email failed for {}: {}", user.email, e.message)
                    }
                }
            }
        }
    }
}
