package com.docuhyphen.app.api.resource.informationrequest.occurrence

import com.docuhyphen.app.api.model.dto.InformationRequestGroupOccurrenceDto
import com.docuhyphen.app.api.model.entity.InformationRequest
import com.docuhyphen.app.api.model.entity.InformationRequestGroupOccurrence
import com.docuhyphen.app.api.model.entity.InformationRequestOwnerType
import com.docuhyphen.app.api.model.informationrequest.InformationRequestItemProblem
import com.docuhyphen.app.api.model.informationrequest.RequestAccessContext
import com.docuhyphen.app.api.model.informationrequest.occurrence.InformationRequestGroupOccurrenceResult
import com.docuhyphen.app.api.resource.informationrequest.occurrence.handler.InformationRequestGroupOccurrenceRequestHandler
import com.docuhyphen.app.api.resource.informationrequest.occurrence.operations.InformationRequestGroupOccurrenceResourceOperations
import com.docuhyphen.app.api.resource.model.CreateInformationRequestGroupOccurrenceRequest
import com.docuhyphen.app.api.resource.model.ReorderInformationRequestGroupOccurrencesRequest
import com.docuhyphen.app.api.resource.model.ResponseError
import com.docuhyphen.app.api.model.auth.authz.AuthorizationContext
import com.docuhyphen.app.api.model.auth.authz.PrincipalRef
import com.docuhyphen.app.api.service.command.CommandPreconditionException
import com.docuhyphen.app.api.service.informationrequest.InformationRequestErrorCatalog
import com.docuhyphen.app.api.service.informationrequest.InformationRequestItemRefusalException
import com.docuhyphen.app.api.service.informationrequest.access.InformationRequestAccessContextFactory
import com.docuhyphen.app.api.service.informationrequest.lifecycle.InformationRequestLifecycleException
import com.docuhyphen.app.api.service.informationrequest.occurrence.InformationRequestGroupOccurrenceService
import io.quarkus.security.ForbiddenException
import jakarta.ws.rs.DELETE
import jakarta.ws.rs.PATCH
import jakarta.ws.rs.POST
import jakarta.ws.rs.Path
import jakarta.ws.rs.core.Response
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.mockito.kotlin.*
import java.util.*

class InformationRequestGroupOccurrenceResourceContractTest
{
    private val occurrenceService = mock<InformationRequestGroupOccurrenceService>()
    private val accessContextFactory = mock<InformationRequestAccessContextFactory>()
    private val resource = InformationRequestGroupOccurrenceResource(occurrenceService, accessContextFactory)
    private val requestId = UUID.randomUUID()
    private val access = RequestAccessContext(PrincipalRef.participant(UUID.randomUUID()), AuthorizationContext())

    init
    {
        whenever(accessContextFactory.currentAuthenticated()).thenReturn(access)
    }

    @Test
    fun `resource is mounted under the request group occurrence sub-path and exposes add remove and reorder`()
    {
        val resourceClass = InformationRequestGroupOccurrenceResourceOperations::class.java
        val methods = resourceClass.declaredMethods.associateBy { it.name }

        assertEquals("/information-requests/{id}/group-occurrences", resourceClass.getAnnotation(Path::class.java).value)
        assertTrue(methods.getValue("add").isAnnotationPresent(POST::class.java))
        assertTrue(methods.getValue("remove").isAnnotationPresent(DELETE::class.java))
        assertEquals("/{occurrenceId}", methods.getValue("remove").getAnnotation(Path::class.java).value)
        assertTrue(methods.getValue("reorder").isAnnotationPresent(PATCH::class.java))
        assertEquals("/order", methods.getValue("reorder").getAnnotation(Path::class.java).value)
        assertEquals(emptyList<String>(), jaxRsAnnotationsOn(InformationRequestGroupOccurrenceResource::class.java))
        assertEquals(
            emptyList<String>(),
            jaxRsAnnotationsOn(InformationRequestGroupOccurrenceRequestHandler::class.java)
        )
    }

    @Test
    fun `a wildcard If-Match is sent to the service as a missing precondition`() {
        whenever(occurrenceService.add(any()))
            .thenThrow(CommandPreconditionException.required("\"responses-etag\""))

        val response = resource.add(
            requestId.toString(),
            CreateInformationRequestGroupOccurrenceRequest(groupKey = "items"),
            "*",
            "key-1",
        )

        assertEquals(428, response.status)
        verify(occurrenceService).add(
            org.mockito.kotlin.argThat { precondition == com.docuhyphen.app.api.model.command.CommandPrecondition.Absent },
        )
    }

    @Test
    fun `add validates the request before touching the service`()
    {
        val response = resource.add(
            "not-a-uuid",
            CreateInformationRequestGroupOccurrenceRequest(groupKey = "items"),
            "\"etag\"",
            "key-1",
        )

        assertEquals(Response.Status.BAD_REQUEST.statusCode, response.status)
        verify(occurrenceService, never()).add(any())
    }

    @Test
    fun `add delegates with precondition and returns active occurrence projection with ETag`()
    {
        val occurrence = occurrence("items[0]")
        whenever(occurrenceService.add(any())).thenReturn(
            InformationRequestGroupOccurrenceResult(
                request = request(),
                responseETag = "\"occurrences-etag\"",
                occurrences = listOf(occurrence),
            ),
        )

        val response = resource.add(
            requestId.toString(),
            CreateInformationRequestGroupOccurrenceRequest(groupKey = "items"),
            "\"etag\"",
            "key-1",
        )

        assertEquals(Response.Status.OK.statusCode, response.status)
        assertEquals("\"occurrences-etag\"", response.getHeaderString("ETag"))
        val body = (response.entity as Array<*>).map { it as InformationRequestGroupOccurrenceDto }
        assertEquals("items[0]", body.single().occurrencePath)
        verify(occurrenceService).add(any())
    }

    @Test
    fun `remove and reorder map service refusals to stable statuses`()
    {
        whenever(occurrenceService.remove(any()))
            .thenThrow(CommandPreconditionException.stale("\"current-etag\""))
        whenever(occurrenceService.reorder(any()))
            .thenThrow(
                InformationRequestLifecycleException(
                    InformationRequestErrorCatalog.GROUP_OCCURRENCE_ORDER_INVALID,
                    "The occurrence order is invalid",
                ),
            )

        val stale = resource.remove(
            requestId.toString(),
            UUID.randomUUID().toString(),
            "\"stale\"",
            "remove-key",
        )
        val invalidOrder = resource.reorder(
            requestId.toString(),
            ReorderInformationRequestGroupOccurrencesRequest("items", occurrenceIds = emptyList()),
            "\"etag\"",
            "reorder-key",
        )

        assertEquals(412, stale.status)
        assertEquals("\"current-etag\"", stale.getHeaderString("ETag"))
        assertEquals(Response.Status.CONFLICT.statusCode, invalidOrder.status)
        assertEquals(
            InformationRequestErrorCatalog.GROUP_OCCURRENCE_ORDER_INVALID,
            (invalidOrder.entity as ResponseError).reasonCode,
        )
    }

    @Test
    fun `a request the service cannot find maps to 404 with its reason code`() {
        whenever(occurrenceService.remove(any()))
            .thenThrow(
                InformationRequestLifecycleException(
                    InformationRequestErrorCatalog.NOT_FOUND,
                    "Information Request not found"
                )
            )

        val response = resource.remove(requestId.toString(), UUID.randomUUID().toString(), "\"etag\"", "remove-key")

        assertEquals(Response.Status.NOT_FOUND.statusCode, response.status)
        assertEquals(InformationRequestErrorCatalog.NOT_FOUND, (response.entity as ResponseError).reasonCode)
    }

    @Test
    fun `an item refusal from an occurrence change maps to 409 naming each problem`() {
        whenever(occurrenceService.add(any())).thenThrow(
            InformationRequestItemRefusalException(
                InformationRequestErrorCatalog.STRUCTURED_RESPONSE_VALIDATION_FAILED,
                "The response did not pass structured validation",
                listOf(
                    InformationRequestItemProblem(
                        code = InformationRequestErrorCatalog.STRUCTURED_RESPONSE_VALIDATION_FAILED,
                        message = "The entries no longer cover every period",
                        occurrencePath = "items[0]",
                    ),
                ),
            ),
        )

        val response = resource.add(
            requestId.toString(),
            CreateInformationRequestGroupOccurrenceRequest(groupKey = "items"),
            "\"etag\"",
            "key-1",
        )

        assertEquals(Response.Status.CONFLICT.statusCode, response.status)
        val body = org.junit.jupiter.api.Assertions.assertInstanceOf(
            com.docuhyphen.app.api.model.dto.InformationRequestItemRefusalDto::class.java,
            response.entity,
        )
        assertEquals(InformationRequestErrorCatalog.STRUCTURED_RESPONSE_VALIDATION_FAILED, body.reasonCode)
        assertEquals(listOf("items[0]"), body.problems.map { it.occurrencePath })
    }

    @Test
    fun `a denial from the occurrence service maps to 403`()
    {
        whenever(occurrenceService.add(any()))
            .thenThrow(ForbiddenException("Access denied to change Information Request group occurrences"))

        val response = resource.add(
            requestId.toString(),
            CreateInformationRequestGroupOccurrenceRequest(groupKey = "items"),
            "\"etag\"",
            "key-1",
        )

        assertEquals(Response.Status.FORBIDDEN.statusCode, response.status)
    }

    private fun request() = InformationRequest().apply {
        id = requestId
        exchangeId = UUID.randomUUID()
        templateVersionId = UUID.randomUUID()
        ownerType = InformationRequestOwnerType.ORGANIZATION
    }

    private fun occurrence(path: String) = InformationRequestGroupOccurrence().apply {
        informationRequestId = requestId
        sourceTemplateGroupId = UUID.randomUUID()
        occurrenceIndex = 0
        occurrencePath = path
    }

    private fun jaxRsAnnotationsOn(type: Class<*>): List<String> =
        (type.annotations.toList() + type.declaredMethods.flatMap { method ->
            method.annotations.toList() + method.parameterAnnotations.flatMap { it.toList() }
        })
            .map { it.annotationClass.java.name }
            .filter { it.startsWith("jakarta.ws.rs.") }
}
