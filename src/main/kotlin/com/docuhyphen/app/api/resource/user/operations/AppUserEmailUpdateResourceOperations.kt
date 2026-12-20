package com.docuhyphen.app.api.resource.user.operations

import com.docuhyphen.app.api.resource.model.CompleteAddOrUpdateEmailRequest
import com.docuhyphen.app.api.resource.model.ConfirmOldEmailForUpdateRequest
import com.docuhyphen.app.api.resource.model.InitiateAddOrUpdateEmailRequest
import jakarta.ws.rs.Consumes
import jakarta.ws.rs.POST
import jakarta.ws.rs.Path
import jakarta.ws.rs.Produces
import jakarta.ws.rs.core.MediaType
import jakarta.ws.rs.core.Response

@Path("/app-users")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
interface AppUserEmailUpdateResourceOperations {
    @POST
    @Path("/current/email/update-initiation")
    fun initiateEmailUpdate(addOrUpdateEmailRequest: InitiateAddOrUpdateEmailRequest): Response

    @POST
    @Path("/current/email/update-old-email-confirmation")
    fun confirmOldEmailForUpdate(request: ConfirmOldEmailForUpdateRequest): Response

    @POST
    @Path("/current/email/update-completion")
    fun completeEmailUpdate(request: CompleteAddOrUpdateEmailRequest): Response
}
