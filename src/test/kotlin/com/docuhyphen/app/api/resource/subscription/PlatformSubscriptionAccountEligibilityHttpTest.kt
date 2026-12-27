package com.docuhyphen.app.api.resource.subscription

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.http.ContentType
import io.restassured.response.Response
import io.restassured.specification.RequestSpecification
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertAll
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.function.Executable
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class PlatformSubscriptionAccountEligibilityHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private val subscriptionsMessage = "Only registered individual accounts can hold user subscriptions"
    private val featureEntitlementsMessage = "Only registered individual accounts can hold feature entitlements"
    private val trialsMessage = "Only registered individual accounts can receive user trials"

    private data class Route(
        val label: String,
        val ineligibleMessage: String,
        val send: (RequestSpecification, String) -> Response,
    )

    private val routes = listOf(
        Route("user policy view", subscriptionsMessage) { request, id ->
            request.get("/platform/users/$id/subscription-policy")
        },
        Route("user policy update", subscriptionsMessage) { request, id ->
            request.body("""{"planCode":"UNKNOWN_PLAN","subscriptionStatus":"ACTIVE","changeReason":"Synthetic change"}""")
                .patch("/platform/users/$id/subscription-policy")
        },
        Route("feature entitlement view", featureEntitlementsMessage) { request, id ->
            request.get("/platform/users/$id/feature-entitlements")
        },
        Route("feature entitlement replace", featureEntitlementsMessage) { request, id ->
            request.body(
                """{"entitlements":[{"featureCode":"PROCESS_CAPABILITY","enabled":true}],"changeReason":"${"r".repeat(1025)}"}""",
            ).put("/platform/users/$id/feature-entitlements")
        },
        Route("trial start", trialsMessage) { request, id ->
            request.body("""{"planCode":"BUSINESS","reason":"Synthetic trial"}""")
                .post("/platform/users/$id/subscription-trials")
        },
        Route("trial extend", trialsMessage) { request, id ->
            request.body("""{"currentPeriodEnd":"not-a-time","reason":"Synthetic extension"}""")
                .patch("/platform/users/$id/subscription-trials/current")
        },
        Route("trial end", subscriptionsMessage) { request, id ->
            request.body("""{"reason":"Synthetic end"}""")
                .delete("/platform/users/$id/subscription-trials/current")
        },
        Route("trial convert", subscriptionsMessage) { request, id ->
            request.body(
                """{"billingFrequency":"MONTHLY","currentPeriodEnd":"2030-01-01T00:00:00Z","seatCapacity":5,"reason":"Synthetic conversion"}""",
            ).post("/platform/users/$id/subscription-trials/current/conversions")
        },
    )

    private fun account(appAdmin: Boolean = false, temporary: Boolean = false, application: Boolean = false): UUID
    {
        val userId = UUID.randomUUID()
        val personId = UUID.randomUUID()
        val applicationId = if (application) UUID.randomUUID() else null
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                "INSERT INTO person (id, first_name, last_name, created_date) VALUES (?, 'Process', 'Member', now())",
                personId,
            )
            if (applicationId != null)
            {
                execute(
                    connection,
                    """
                    INSERT INTO application (is_active, created_date, id, api_key, api_secret_hash, application_type, name)
                    VALUES (TRUE, now(), ?, ?, ?, 'SERVICE', 'Process Service')
                    """.trimIndent(),
                    applicationId, "key-$applicationId", "secret-$applicationId",
                )
            }
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled, person_id, application_id)
                VALUES (?, TRUE, ?, ?, TRUE, ?, 0, 0, 'EMAIL', FALSE, FALSE, ?, ?)
                """.trimIndent(),
                userId, now, "account-eligibility-${userId.toString().take(8)}@process.test", temporary, personId,
                applicationId,
            )
            if (appAdmin)
            {
                execute(
                    connection,
                    "INSERT INTO app_role_assignment (id, app_user_id, role_name, granted_at, is_active) VALUES (?, ?, 'APP_ADMIN', now(), true)",
                    UUID.randomUUID(),
                    userId,
                )
            }
        }
        return userId
    }

    private fun auditRowCount(actorId: UUID): Int
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement("SELECT count(*) FROM audit_outbox WHERE actor_id = ?").use { statement ->
                statement.setObject(1, actorId)
                statement.executeQuery().use { rows ->
                    rows.next()
                    return rows.getInt(1)
                }
            }
        }
    }

    private data class Outcome(val label: String, val response: Response, val newAuditRows: Int)

    private fun send(caller: InformationRequestSignedInCaller, adminId: UUID, route: Route, id: String, label: String): Outcome
    {
        val before = auditRowCount(adminId)
        val response = route.send(
            caller.authorized()
                .header("X-Request-Id", "account-eligibility-${UUID.randomUUID()}")
                .contentType(ContentType.JSON),
            id,
        )
        return Outcome("${route.label} / $label", response, auditRowCount(adminId) - before)
    }

    private fun errorBody(message: String): Map<String, Any?> =
        mapOf("errorMessage" to message, "reasonCode" to null, "retryAfterSeconds" to null)

    @Test
    fun `every platform user route refuses ids that do not name a registered individual account`()
    {
        val adminId = account(appAdmin = true)
        val temporaryId = account(temporary = true)
        val applicationId = account(application = true)
        val caller = InformationRequestSignedInCaller.signIn(appUsers, adminId)

        val checks = routes.flatMap { route ->
            listOf(
                Triple("invalid id", "not-an-id", "Invalid app user ID format"),
                Triple("unknown id", UUID.randomUUID().toString(), "App user not found"),
                Triple("temporary account", temporaryId.toString(), route.ineligibleMessage),
                Triple("application account", applicationId.toString(), route.ineligibleMessage),
            ).map { (label, id, message) ->
                val outcome = send(caller, adminId, route, id, label)
                listOf(
                    Executable { assertEquals(400, outcome.response.statusCode, "${outcome.label}: ${outcome.response.asString()}") },
                    Executable {
                        assertEquals(errorBody(message), outcome.response.jsonPath().getMap<String, Any?>(""), outcome.label)
                    },
                    Executable { assertEquals(0, outcome.newAuditRows, outcome.label) },
                )
            }.flatten()
        }

        assertAll(checks)
    }

    @Test
    fun `a registered individual account reaches the next check of every platform user route`()
    {
        val adminId = account(appAdmin = true)
        val subjectId = account()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, adminId)

        val outcomes = routes.associate { route ->
            route.label to send(caller, adminId, route, subjectId.toString(), "registered account")
        }

        val expected = mapOf(
            "user policy view" to Pair(200, null),
            "user policy update" to Pair(400, "Unknown subscription plan code: UNKNOWN_PLAN"),
            "feature entitlement view" to Pair(200, null),
            "feature entitlement replace" to Pair(400, "Change reason must be at most 1024 characters"),
            "trial start" to Pair(400, "Personal is the required trial plan"),
            "trial extend" to Pair(400, "Invalid trial end; use an ISO-8601 UTC timestamp"),
            "trial end" to Pair(400, "Subscription does not hold the required paid trial plan"),
            "trial convert" to Pair(400, "Seat capacity is only valid for an organization conversion"),
        )

        assertAll(
            routes.flatMap { route ->
                val outcome = outcomes.getValue(route.label)
                val (status, message) = expected.getValue(route.label)
                listOfNotNull(
                    Executable { assertEquals(status, outcome.response.statusCode, "${outcome.label}: ${outcome.response.asString()}") },
                    message?.let {
                        Executable {
                            assertEquals(errorBody(it), outcome.response.jsonPath().getMap<String, Any?>(""), outcome.label)
                        }
                    },
                    if (status == 200) Executable { assertEquals(1, outcome.newAuditRows, outcome.label) } else null,
                    if (status == 200)
                    {
                        Executable {
                            assertEquals(subjectId.toString(), outcome.response.jsonPath().getString("appUserId"), outcome.label)
                        }
                    }
                    else null,
                )
            },
        )
    }
}
