package com.docuhyphen.app.api.resource.organization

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
class PlatformOrganizationAdminAccessHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private val deniedReason = "Caller lacks effective App Administrator privilege"
    private val deniedMessage = "User does not have permission to administer platform organizations"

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
                userId, now, "platform-organization-${userId.toString().take(8)}@process.test", personId,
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
                VALUES (?, 'Process Owner', ?, FALSE, FALSE, now())
                """.trimIndent(),
                organizationId, "REG-${organizationId.toString().take(8)}",
            )
        }
        return organizationId
    }

    private fun organizationFlags(organizationId: UUID): String
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement(
                "SELECT is_active || '|' || verification_complete FROM organization WHERE id = ?",
            ).use { statement ->
                statement.setObject(1, organizationId)
                statement.executeQuery().use { rows ->
                    rows.next()
                    return rows.getString(1)
                }
            }
        }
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
        caller: InformationRequestSignedInCaller,
        send: (RequestSpecification) -> Response,
    ): Call
    {
        val before = auditRows(actorId).size
        val response = send(
            caller.authorized()
                .header("X-Request-Id", "platform-organization-${UUID.randomUUID()}")
                .contentType(ContentType.JSON),
        )
        return Call(label, response, auditRows(actorId).drop(before).sorted())
    }

    private fun calls(actorId: UUID, organizationId: UUID): List<Call>
    {
        val caller = InformationRequestSignedInCaller.signIn(appUsers, actorId)
        return listOf(
            call(actorId, "list", caller) { it.get("/platform/organizations") },
            call(actorId, "view", caller) { it.get("/platform/organizations/$organizationId") },
            call(actorId, "feature entitlements view", caller) {
                it.get("/platform/organizations/$organizationId/feature-entitlements")
            },
            call(actorId, "feature entitlements replace", caller) {
                it.body("""{"entitlements":[],"changeReason":"Synthetic change"}""")
                    .put("/platform/organizations/$organizationId/feature-entitlements")
            },
            call(actorId, "status update", caller) {
                it.body("""{"active":true,"verificationComplete":true,"changeReason":"Synthetic change"}""")
                    .patch("/platform/organizations/$organizationId/status")
            },
        )
    }

    @Test
    fun `a signed in account without App Administrator is refused by every platform organization route`()
    {
        val memberId = registeredUser(appAdmin = false)
        val organizationId = organization()

        val calls = calls(memberId, organizationId)

        val expectedRows = mapOf(
            "list" to listOf("platform.organization.list|DENIED|PLATFORM_ORGANIZATION|-|-|PLATFORM|$deniedReason"),
            "view" to listOf("platform.organization.view|DENIED|PLATFORM_ORGANIZATION|-|-|PLATFORM|$deniedReason"),
            "feature entitlements view" to listOf(
                "platform.org_feature_entitlements.view|DENIED|PLATFORM_ORGANIZATION|-|-|PLATFORM|$deniedReason",
            ),
            "feature entitlements replace" to emptyList(),
            "status update" to emptyList(),
        )
        assertAll(
            calls.flatMap { call ->
                listOf(
                    Executable { assertEquals(403, call.response.statusCode, "${call.label}: ${call.response.asString()}") },
                    Executable {
                        assertEquals(
                            mapOf("errorMessage" to deniedMessage, "reasonCode" to null, "retryAfterSeconds" to null),
                            call.response.jsonPath().getMap<String, Any?>(""),
                            call.label,
                        )
                    },
                    Executable { assertEquals(expectedRows.getValue(call.label), call.auditRows, call.label) },
                )
            } + Executable { assertEquals("false|false", organizationFlags(organizationId)) },
        )
    }

    @Test
    fun `an App Administrator passes the gate of every platform organization route`()
    {
        val adminId = registeredUser(appAdmin = true)
        val organizationId = organization()

        val calls = calls(adminId, organizationId).associateBy { it.label }

        val expectedRows = mapOf(
            "list" to listOf(
                "platform.organization.list|SUCCESS|-|-|-|PLATFORM|Platform administrator listed restricted organization account summaries",
            ),
            "view" to listOf(
                "platform.organization.view|SUCCESS|ORGANIZATION|$organizationId|-|PLATFORM|Platform administrator viewed a restricted organization account summary",
            ),
            "feature entitlements view" to listOf(
                "platform.org_feature_entitlements.view|SUCCESS|ORGANIZATION|$organizationId|-|PLATFORM|Platform administrator viewed organization feature entitlements",
            ),
            "feature entitlements replace" to listOf(
                "platform.org_feature_entitlements.update|SUCCESS|-|-|-|PLATFORM|-",
                "platform.org_feature_entitlements.update|SUCCESS|ORGANIZATION|$organizationId|APP_ADMIN|PLATFORM|Synthetic change",
            ),
            "status update" to listOf(
                "platform.organization_status.update|SUCCESS|-|-|-|PLATFORM|-",
                "platform.organization_status.update|SUCCESS|ORGANIZATION|$organizationId|APP_ADMIN|PLATFORM|Synthetic change",
            ),
        )
        assertAll(
            calls.values.flatMap { call ->
                listOf(
                    Executable { assertEquals(200, call.response.statusCode, "${call.label}: ${call.response.asString()}") },
                    Executable { assertEquals(expectedRows.getValue(call.label), call.auditRows, call.label) },
                )
            } + Executable { assertEquals("true|true", organizationFlags(organizationId)) },
        )
    }
}
