package com.docuhyphen.app.api.resource.subscription

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.http.ContentType
import io.restassured.response.Response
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
class SubscriptionTrialRequestEligibilityHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private fun account(temporary: Boolean = false, application: Boolean = false): UUID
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
                userId, now, "trial-request-${userId.toString().take(8)}@process.test", temporary, personId,
                applicationId,
            )
        }
        return userId
    }

    private fun count(sql: String, id: UUID): Int
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement(sql).use { statement ->
                statement.setObject(1, id)
                statement.executeQuery().use { rows ->
                    rows.next()
                    return rows.getInt(1)
                }
            }
        }
    }

    private fun trialRequestRows(requesterId: UUID): Int =
        count("SELECT count(*) FROM subscription_trial_request WHERE requested_by_app_user_id = ?", requesterId)

    private fun auditRows(actorId: UUID): Int =
        count("SELECT count(*) FROM audit_outbox WHERE actor_id = ?", actorId)

    private fun current(caller: InformationRequestSignedInCaller): Response =
        caller.authorized().get("/subscription-trial-requests/current")

    private fun create(caller: InformationRequestSignedInCaller): Response =
        caller.authorized()
            .contentType(ContentType.JSON)
            .body("""{"note":"Synthetic note"}""")
            .post("/subscription-trial-requests")

    private fun errorBody(message: String): Map<String, Any?> =
        mapOf("errorMessage" to message, "reasonCode" to null, "retryAfterSeconds" to null)

    @Test
    fun `temporary and application accounts cannot read or request a subscription trial`()
    {
        val callers = mapOf(
            "temporary" to account(temporary = true),
            "application" to account(application = true),
            "temporary application" to account(temporary = true, application = true),
        )

        val checks = callers.flatMap { (label, userId) ->
            val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)
            listOf("current" to current(caller), "create" to create(caller)).flatMap { (route, response) ->
                listOf(
                    Executable { assertEquals(403, response.statusCode, "$label / $route: ${response.asString()}") },
                    Executable {
                        assertEquals(
                            errorBody("Only registered users can request subscription trials"),
                            response.jsonPath().getMap<String, Any?>(""),
                            "$label / $route",
                        )
                    },
                )
            } + listOf(
                Executable { assertEquals(0, trialRequestRows(userId), "$label trial request rows") },
                Executable { assertEquals(0, auditRows(userId), "$label audit rows") },
            )
        }

        assertAll(checks)
    }

    @Test
    fun `a registered individual account reads and requests a subscription trial`()
    {
        val userId = account()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)

        val before = current(caller)
        val created = create(caller)

        assertAll(
            Executable { assertEquals(200, before.statusCode, before.asString()) },
            Executable { assertEquals(true, before.jsonPath().getBoolean("eligible"), before.asString()) },
            Executable { assertEquals(201, created.statusCode, created.asString()) },
            Executable { assertEquals("PENDING", created.jsonPath().getString("status"), created.asString()) },
            Executable { assertEquals(1, trialRequestRows(userId)) },
        )
    }
}
