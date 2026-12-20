package com.docuhyphen.app.api.resource

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.RestAssured.given
import io.restassured.http.ContentType
import io.restassured.response.Response
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class ResourceRouteResolutionHttpTest {
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    @Test
    fun `signed-in routes resolve and refuse a caller with no access token`() {
        val unexpected = SIGNED_IN_ROUTES.mapNotNull { route ->
            val answer = send(route)
            "$route answered ${answer.statusCode}".takeUnless { answer.statusCode == 401 }
        }

        assertTrue(unexpected.isEmpty(), "Signed-in routes that did not ask for an access token: $unexpected")
    }

    @Test
    fun `public routes resolve and are not refused for a missing access token`() {
        val unserved = send("POST /no-route-serves-this-path")
        val unexpected = PUBLIC_ROUTES.mapNotNull { route ->
            val answer = send(route)
            val unresolved = answer.statusCode == 405 ||
                (answer.statusCode == unserved.statusCode && answer.asString() == unserved.asString())
            val refusedForMissingToken = answer.statusCode == 401 && answer.asString() == MISSING_TOKEN_REFUSAL
            "$route answered ${answer.statusCode} ${answer.asString().take(120)}"
                .takeIf { unresolved || refusedForMissingToken }
        }

        assertEquals(404, unserved.statusCode, unserved.asString())
        assertTrue(unexpected.isEmpty(), "Public routes that did not resolve or asked for an access token: $unexpected")
    }

    @Test
    fun `the current-user routes answer for the signed-in caller`() {
        val caller = InformationRequestSignedInCaller.signIn(appUsers, insertUser())

        val current = caller.authorized().get("/app-users/current")
        val settings = caller.authorized()
            .contentType(ContentType.JSON)
            .body("""{"theme":"dark"}""")
            .put("/app-users/current/settings")
        val session = caller.authorized().get("/app-users/current/session")
        val mfa = caller.authorized().get("/app-users/current/mfa-configurations")

        assertEquals(200, current.statusCode, current.asString())
        assertEquals(caller.userId.toString(), current.jsonPath().getString("id"))
        assertEquals(200, settings.statusCode, settings.asString())
        assertEquals("dark", settings.jsonPath().getString("theme"))
        assertEquals(200, session.statusCode, session.asString())
        assertEquals(200, mfa.statusCode, mfa.asString())
    }

    private fun send(route: String): Response {
        val verb = route.substringBefore(' ')
        val path = route.substringAfter(' ')
        val request = when {
            route in MULTIPART_ROUTES -> given().multiPart("file", "picture.png", ByteArray(1))
            verb in BODY_VERBS -> given().contentType(ContentType.JSON).body("{}")
            else -> given()
        }
        return request.request(verb, path)
    }

    private fun insertUser(): UUID {
        val userId = UUID.randomUUID()
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled)
                VALUES (?, TRUE, now(), ?, TRUE, FALSE, 0, 0, 'EMAIL', FALSE, FALSE)
                """.trimIndent(),
                userId,
                "route-caller-${userId.toString().take(8)}@process.test",
            )
        }
        return userId
    }

    private companion object {
        const val MISSING_TOKEN_REFUSAL = "Unauthorized request"
        const val ID = "3f9c0e0a-3e8a-4a4e-9b0e-0c9e1c9a0a01"
        val BODY_VERBS = setOf("POST", "PUT", "PATCH")
        val MULTIPART_ROUTES = setOf("POST /app-users/current/avatar")
        val SIGNED_IN_ROUTES = listOf(
            "GET /app-users/current",
            "GET /app-users/current/session",
            "PUT /app-users/current/settings",
            "PUT /app-users/current/person",
            "POST /app-users/current/avatar",
            "GET /app-users/current/avatar",
            "DELETE /app-users/current/avatar",
            "GET /app-users/current/mfa-configurations",
            "GET /app-users/$ID/avatar",
            "PUT /app-users/$ID/settings",
            "GET /app-users/$ID/persons/$ID/organization",
            "POST /app-users/current/email/update-initiation",
            "POST /app-users/current/email/update-old-email-confirmation",
            "POST /app-users/current/email/update-completion",
            "POST /entity-registrations/persons",
            "POST /entity-registrations/organizations",
            "POST /auth/admin-approvals",
            "POST /auth/step-up/initiation",
            "POST /auth/step-up/completion",
            "POST /auth/identity-providers/link/initiation",
            "POST /auth/identity-providers/internal/password-setup",
            "POST /contact-details/$ID/email/update-initiation",
            "POST /contact-details/$ID/email/update-completion",
            "POST /contact-details/$ID/phone/update-initiation",
            "POST /contact-details/$ID/phone/update-completion",
            "POST /sequences/$ID/reset",
            "GET /workflows/entity-lookup-results",
            "POST /workflows/steps/$ID/decisions",
            "GET /exchanges/search-results",
            "POST /organizations/$ID/identity-providers/secrets/rotation/runs",
            "GET /auth/applications/integration/pings",
            "GET /auth/applications/service/pings",
        )
        val PUBLIC_ROUTES = listOf(
            "POST /auth/sign-in/initiation",
            "POST /auth/sign-in/method-lookup",
            "POST /auth/oauth/link-confirmations",
            "POST /auth/sign-up/email-confirmations",
            "GET /auth/sign-up/email-confirmations/confirmation-token",
            "POST /auth/token/refreshes",
            "POST /no-auth/exchanges/$ID/access-code-verifications",
            "POST /auth/applications/tokens",
        )
    }
}
