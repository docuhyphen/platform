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
class PlatformSubscriptionAdminAccessHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private val deniedReason = "Caller lacks effective App Administrator privilege"

    private fun registeredUser(appAdmin: Boolean): UUID
    {
        val userId = UUID.randomUUID()
        val personId = UUID.randomUUID()
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                "INSERT INTO person (id, first_name, last_name, created_date) VALUES (?, 'Process', 'Member', now())",
                personId,
            )
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled, person_id)
                VALUES (?, TRUE, ?, ?, TRUE, FALSE, 0, 0, 'EMAIL', FALSE, FALSE, ?)
                """.trimIndent(),
                userId, now, "platform-access-${userId.toString().take(8)}@process.test", personId,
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

    private fun organization(): UUID
    {
        val organizationId = UUID.randomUUID()
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO organization (id, name, registration_number, is_active, verification_complete, created_date)
                VALUES (?, 'Process Owner', ?, TRUE, TRUE, now())
                """.trimIndent(),
                organizationId, "REG-${organizationId.toString().take(8)}",
            )
        }
        return organizationId
    }

    private fun auditRows(actorId: UUID): List<String>
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement(
                """
                SELECT event_type_key || '|' || outcome || '|' || coalesce(target_type, '-') || '|'
                       || coalesce(target_id, '-') || '|' || coalesce(actor_role, '-') || '|' || owner_type || '|'
                       || coalesce(reason, '-')
                FROM audit_outbox WHERE actor_id = ? ORDER BY occurred_at, event_type_key
                """.trimIndent(),
            ).use { statement ->
                statement.setObject(1, actorId)
                statement.executeQuery().use { rows ->
                    val result = mutableListOf<String>()
                    while (rows.next()) result.add(rows.getString(1))
                    return result
                }
            }
        }
    }

    private data class Call(val label: String, val response: Response, val auditRows: List<String>)

    private fun call(
        actorId: UUID,
        label: String,
        send: (RequestSpecification) -> Response,
        caller: InformationRequestSignedInCaller,
    ): Call
    {
        val before = auditRows(actorId).size
        val response = send(
            caller.authorized()
                .header("X-Request-Id", "platform-access-${UUID.randomUUID()}")
                .contentType(ContentType.JSON),
        )
        return Call(label, response, auditRows(actorId).drop(before))
    }

    @Test
    fun `a signed in account without App Administrator is refused by every platform subscription service`()
    {
        val memberId = registeredUser(appAdmin = false)
        val subjectId = registeredUser(appAdmin = false)
        val organizationId = organization()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, memberId)

        val calls = listOf(
            call(memberId, "organization policy view", { it.get("/platform/organizations/$organizationId/subscription-policy") }, caller),
            call(
                memberId,
                "organization policy upsert",
                {
                    it.body("""{"tierCode":"BUSINESS","changeReason":"Synthetic change"}""")
                        .put("/platform/organizations/$organizationId/subscription-policy")
                },
                caller,
            ),
            call(memberId, "trial request list", { it.get("/platform/subscription-trial-requests") }, caller),
            call(
                memberId,
                "trial start",
                {
                    it.body("""{"planCode":"PERSONAL","reason":"Synthetic trial"}""")
                        .post("/platform/users/$subjectId/subscription-trials")
                },
                caller,
            ),
            call(
                memberId,
                "trial end",
                {
                    it.body("""{"reason":"Synthetic end"}""")
                        .delete("/platform/users/$subjectId/subscription-trials/current")
                },
                caller,
            ),
            call(memberId, "feature entitlement view", { it.get("/platform/users/$subjectId/feature-entitlements") }, caller),
            call(memberId, "user policy view", { it.get("/platform/users/$subjectId/subscription-policy") }, caller),
        )

        val expected = mapOf(
            "organization policy view" to Pair(
                "User does not have permission to manage organization subscription policies",
                listOf("platform.org_subscription_policy.view|DENIED|PLATFORM_ORGANIZATION|-|-|PLATFORM|$deniedReason"),
            ),
            "organization policy upsert" to Pair(
                "User does not have permission to manage organization subscription policies",
                emptyList(),
            ),
            "trial request list" to Pair(
                "User does not have permission to manage trial requests",
                listOf("platform.subscription_trial_request.list|DENIED|SUBSCRIPTION_TRIAL_REQUEST|-|-|PLATFORM|$deniedReason"),
            ),
            "trial start" to Pair(
                "User does not have permission to manage subscription trials",
                emptyList(),
            ),
            "trial end" to Pair(
                "User does not have permission to manage subscription trials",
                emptyList(),
            ),
            "feature entitlement view" to Pair(
                "User does not have permission to administer individual account feature entitlements",
                listOf("platform.user_feature_entitlements.view|DENIED|APP_USER|-|-|PLATFORM|$deniedReason"),
            ),
            "user policy view" to Pair(
                "User does not have permission to manage user subscription policies",
                listOf("platform.user_subscription_policy.view|DENIED|PLATFORM_USER_SUBSCRIPTION|-|-|PLATFORM|$deniedReason"),
            ),
        )

        assertAll(
            calls.flatMap { call ->
                val (message, rows) = expected.getValue(call.label)
                listOf(
                    Executable { assertEquals(403, call.response.statusCode, "${call.label}: ${call.response.asString()}") },
                    Executable {
                        assertEquals(
                            mapOf("errorMessage" to message, "reasonCode" to null, "retryAfterSeconds" to null),
                            call.response.jsonPath().getMap<String, Any?>(""),
                            call.label,
                        )
                    },
                    Executable { assertEquals(rows, call.auditRows, call.label) },
                )
            },
        )
    }

    @Test
    fun `an App Administrator passes the gate of every platform subscription service`()
    {
        val adminId = registeredUser(appAdmin = true)
        val subjectId = registeredUser(appAdmin = false)
        val organizationId = organization()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, adminId)

        val organizationPolicy = call(adminId, "organization policy view", { it.get("/platform/organizations/$organizationId/subscription-policy") }, caller)
        val trialRequests = call(adminId, "trial request list", { it.get("/platform/subscription-trial-requests") }, caller)
        val trialStart = call(
            adminId,
            "trial start",
            {
                it.body("""{"planCode":"PERSONAL","reason":"Synthetic trial"}""")
                    .post("/platform/users/not-an-id/subscription-trials")
            },
            caller,
        )
        val trialEnd = call(
            adminId,
            "trial end",
            {
                it.body("""{"reason":"Synthetic end"}""")
                    .delete("/platform/users/not-an-id/subscription-trials/current")
            },
            caller,
        )
        val featureEntitlements = call(adminId, "feature entitlement view", { it.get("/platform/users/$subjectId/feature-entitlements") }, caller)
        val userPolicy = call(adminId, "user policy view", { it.get("/platform/users/$subjectId/subscription-policy") }, caller)

        assertAll(
            { assertEquals(200, organizationPolicy.response.statusCode, organizationPolicy.response.asString()) },
            {
                assertEquals(
                    listOf("platform.org_subscription_policy.view|SUCCESS|ORGANIZATION|$organizationId|-|PLATFORM|Platform admin viewed organization subscription policy"),
                    organizationPolicy.auditRows,
                )
            },
            { assertEquals(200, trialRequests.response.statusCode, trialRequests.response.asString()) },
            {
                assertEquals(
                    listOf("platform.subscription_trial_request.list|SUCCESS|SUBSCRIPTION_TRIAL_REQUEST|-|APP_ADMIN|PLATFORM|Listed all trial requests"),
                    trialRequests.auditRows,
                )
            },
            { assertEquals(400, trialStart.response.statusCode, trialStart.response.asString()) },
            { assertEquals("Invalid app user ID format", trialStart.response.jsonPath().getString("errorMessage")) },
            { assertEquals(400, trialEnd.response.statusCode, trialEnd.response.asString()) },
            { assertEquals("Invalid app user ID format", trialEnd.response.jsonPath().getString("errorMessage")) },
            { assertEquals(200, featureEntitlements.response.statusCode, featureEntitlements.response.asString()) },
            {
                assertEquals(
                    listOf("platform.user_feature_entitlements.view|SUCCESS|APP_USER|$subjectId|-|PLATFORM|Platform administrator viewed individual account feature entitlements"),
                    featureEntitlements.auditRows,
                )
            },
            { assertEquals(200, userPolicy.response.statusCode, userPolicy.response.asString()) },
            {
                assertEquals(
                    listOf("platform.user_subscription_policy.view|SUCCESS|APP_USER|$subjectId|-|PLATFORM|Platform administrator viewed a user subscription policy"),
                    userPolicy.auditRows,
                )
            },
        )
    }
}
