package com.docuhyphen.app.api.resource.subscription

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.http.ContentType
import jakarta.inject.Inject
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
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
class PlatformFeatureEntitlementReplacementHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private data class Owner(
        val id: UUID,
        val path: String,
        val ownerColumn: String,
        val eventTypeKey: String,
        val targetType: String,
        val defaultReason: String,
    )

    private data class Step(
        val label: String,
        val status: Int,
        val body: Map<String, Any?>,
        val auditRows: List<String>,
        val payload: Map<String, String>?,
        val storedDecisions: List<String>,
    )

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
                userId, now, "feature-replacement-${userId.toString().take(8)}@process.test", personId,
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
                VALUES (?, 'Process Owner', ?, TRUE, FALSE, now())
                """.trimIndent(),
                organizationId, "REG-${organizationId.toString().take(8)}",
            )
        }
        return organizationId
    }

    private fun rows(sql: String, id: UUID): List<String>
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement(sql).use { statement ->
                statement.setObject(1, id)
                statement.executeQuery().use { rows ->
                    val result = mutableListOf<String>()
                    while (rows.next()) result.add(rows.getString(1))
                    return result
                }
            }
        }
    }

    private fun auditRows(actorId: UUID): List<String> = rows(
        """
        SELECT event_type_key || '|' || outcome || '|' || coalesce(target_type, '-') || '|'
               || coalesce(target_id, '-') || '|' || coalesce(actor_role, '-') || '|' || owner_type || '|'
               || coalesce(reason, '-')
        FROM audit_outbox WHERE actor_id = ? ORDER BY occurred_at, event_type_key
        """.trimIndent(),
        actorId,
    )

    private fun servicePayloads(actorId: UUID): List<String> = rows(
        "SELECT payload_json FROM audit_outbox WHERE actor_id = ? AND actor_role = 'APP_ADMIN' ORDER BY occurred_at",
        actorId,
    )

    private fun storedDecisions(owner: Owner): List<String> = rows(
        """
        SELECT feature_code || '|' || is_enabled FROM subscription_feature_entitlement
        WHERE ${owner.ownerColumn} = ? ORDER BY feature_code
        """.trimIndent(),
        owner.id,
    )

    private fun payloadWithoutSourceIp(payloadJson: String): Map<String, String> =
        Json.parseToJsonElement(payloadJson).jsonObject
            .filterKeys { it != "source_ip" }
            .mapValues { it.value.jsonPrimitive.content }

    private fun replace(
        adminId: UUID,
        caller: InformationRequestSignedInCaller,
        owner: Owner,
        label: String,
        requestId: String,
        body: String,
    ): Step
    {
        val rowsBefore = auditRows(adminId).size
        val payloadsBefore = servicePayloads(adminId).size
        val response = caller.authorized()
            .header("X-Request-Id", requestId)
            .contentType(ContentType.JSON)
            .body(body)
            .put(owner.path)
        return Step(
            label = label,
            status = response.statusCode,
            body = response.jsonPath().getMap<String, Any?>(""),
            auditRows = auditRows(adminId).drop(rowsBefore).sorted(),
            payload = servicePayloads(adminId).drop(payloadsBefore).singleOrNull()?.let(::payloadWithoutSourceIp),
            storedDecisions = storedDecisions(owner),
        )
    }

    private fun assertReplacementContract(owner: Owner, adminId: UUID, ownerBody: Map<String, Any?>)
    {
        val caller = InformationRequestSignedInCaller.signIn(appUsers, adminId)
        val enforcedRow = "${owner.eventTypeKey}|SUCCESS|-|-|-|PLATFORM|-"
        fun serviceRow(reason: String) =
            "${owner.eventTypeKey}|SUCCESS|${owner.targetType}|${owner.id}|APP_ADMIN|PLATFORM|$reason"
        val grantRequestId = "replacement-grant-${UUID.randomUUID()}"
        val withdrawRequestId = "replacement-withdraw-${UUID.randomUUID()}"
        val emptyRequestId = "replacement-empty-${UUID.randomUUID()}"

        val grant = replace(
            adminId, caller, owner, "grant", grantRequestId,
            """{"entitlements":[{"featureCode":" process_capability ","enabled":true}],"changeReason":"  Synthetic change  "}""",
        )
        val refused = replace(
            adminId, caller, owner, "refused", "replacement-refused-${UUID.randomUUID()}",
            """{"entitlements":[{"featureCode":"not a code","enabled":true}],"changeReason":"${"r".repeat(1025)}"}""",
        )
        val withdraw = replace(
            adminId, caller, owner, "withdraw", withdrawRequestId,
            """{"entitlements":[],"changeReason":"   "}""",
        )
        val empty = replace(
            adminId, caller, owner, "empty", emptyRequestId,
            """{"entitlements":[]}""",
        )

        val granted = listOf(mapOf("featureCode" to "PROCESS_CAPABILITY", "enabled" to true))
        val expected = listOf(
            Step(
                label = "grant",
                status = 200,
                body = ownerBody + ("entitlements" to granted),
                auditRows = listOf(enforcedRow, serviceRow("Synthetic change")),
                payload = mapOf(
                    "request_id" to grantRequestId,
                    "state_changed" to "true",
                    "before_state" to "",
                    "after_state" to "PROCESS_CAPABILITY=true",
                ),
                storedDecisions = listOf("PROCESS_CAPABILITY|true"),
            ),
            Step(
                label = "refused",
                status = 400,
                body = mapOf(
                    "errorMessage" to "Change reason must be at most 1024 characters",
                    "reasonCode" to null,
                    "retryAfterSeconds" to null,
                ),
                auditRows = emptyList(),
                payload = null,
                storedDecisions = listOf("PROCESS_CAPABILITY|true"),
            ),
            Step(
                label = "withdraw",
                status = 200,
                body = ownerBody + ("entitlements" to emptyList<Any>()),
                auditRows = listOf(enforcedRow, serviceRow(owner.defaultReason)),
                payload = mapOf(
                    "request_id" to withdrawRequestId,
                    "state_changed" to "true",
                    "before_state" to "PROCESS_CAPABILITY=true",
                    "after_state" to "",
                ),
                storedDecisions = emptyList(),
            ),
            Step(
                label = "empty",
                status = 200,
                body = ownerBody + ("entitlements" to emptyList<Any>()),
                auditRows = listOf(enforcedRow, serviceRow(owner.defaultReason)),
                payload = mapOf(
                    "request_id" to emptyRequestId,
                    "before_state" to "",
                    "after_state" to "",
                ),
                storedDecisions = emptyList(),
            ),
        )
        assertAll(
            expected.zip(listOf(grant, refused, withdraw, empty)).map { (want, got) ->
                Executable { assertEquals(want, got, got.label) }
            },
        )
    }

    @Test
    fun `an organization replacement validates the reason, writes the decisions and records the audit`()
    {
        val adminId = registeredUser(appAdmin = true)
        val organizationId = organization()
        val owner = Owner(
            id = organizationId,
            path = "/platform/organizations/$organizationId/feature-entitlements",
            ownerColumn = "organization_id",
            eventTypeKey = "platform.org_feature_entitlements.update",
            targetType = "ORGANIZATION",
            defaultReason = "Platform administrator replaced organization feature entitlements",
        )

        assertReplacementContract(owner, adminId, mapOf("organizationId" to organizationId.toString()))
    }

    @Test
    fun `an individual account replacement validates the reason, writes the decisions and records the audit`()
    {
        val adminId = registeredUser(appAdmin = true)
        val accountId = registeredUser(appAdmin = false)
        val owner = Owner(
            id = accountId,
            path = "/platform/users/$accountId/feature-entitlements",
            ownerColumn = "app_user_id",
            eventTypeKey = "platform.user_feature_entitlements.update",
            targetType = "APP_USER",
            defaultReason = "Platform administrator replaced individual account feature entitlements",
        )

        assertReplacementContract(
            owner,
            adminId,
            mapOf(
                "appUserId" to accountId.toString(),
                "email" to "feature-replacement-${accountId.toString().take(8)}@process.test",
                "displayName" to "Process Member",
            ),
        )
    }
}
