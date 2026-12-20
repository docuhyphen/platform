package com.docuhyphen.app.api.resource.auth.operations

import com.docuhyphen.app.api.resource.model.ApplicationTokenRequest
import jakarta.ws.rs.Consumes
import jakarta.ws.rs.POST
import jakarta.ws.rs.Path
import jakarta.ws.rs.Produces
import jakarta.ws.rs.core.MediaType
import jakarta.ws.rs.core.Response

@Path("/auth/applications")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
interface ApplicationAuthResourceOperations
{
    @POST
    @Path("/tokens")
    fun getApplicationToken(payload: ApplicationTokenRequest): Response
}
